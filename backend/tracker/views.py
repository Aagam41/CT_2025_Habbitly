# tracker/views.py
import json
from pathlib import Path
from collections import defaultdict

from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .serializers import DisplayTruthTableSerializer
from . import utils

DAYS_ORDER = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
DAY_ABBREV_MAP = {
    'mon':'Monday','tue':'Tuesday','wed':'Wednesday','thu':'Thursday','fri':'Friday','sat':'Saturday','sun':'Sunday',
    'monday':'Monday','tuesday':'Tuesday','wednesday':'Wednesday','thursday':'Thursday','friday':'Friday','saturday':'Saturday','sunday':'Sunday'
}

def _normalize_day(day_str):
    if not day_str:
        return None
    key = day_str.strip().lower()[:3]
    return DAY_ABBREV_MAP.get(key) or DAY_ABBREV_MAP.get(day_str.strip().lower())

def _entries_to_weekly_log(entries, activity_vars):
    """
    Convert list of schedule entries (each containing activityId and completed)
    into weekly_log: a list of 7 dicts [Mon..Sun] mapping var_name -> bool.
    - If multiple entries for same activity on a day, we treat completed=True if any entry completed.
    - activity_vars: mapping activityId -> var_name (e.g. "drink-2l-water" -> "drink_2l_water")
    """
    # initialize 7 days with empty dicts
    weekly = [defaultdict(bool) for _ in range(7)]  # Monday..Sunday

    # build map from activityId -> var_name
    # if activityId not in activity_vars, assume caller sends var-like names already;
    # but we prefer activity_vars to be provided/loaded.
    for e in entries:
        day_norm = _normalize_day(e.get('day'))
        if not day_norm:
            continue
        try:
            day_index = DAYS_ORDER.index(day_norm)
        except ValueError:
            continue

        activity_id = e.get('activityId')
        completed = bool(e.get('completed', False))

        # Find var name:
        if activity_id in activity_vars:
            var = activity_vars[activity_id]
        else:
            # fallback: treat activityId as slug and convert to var form
            var = activity_id.replace('-', '_')

        # combine multiple entries: mark true if any True
        weekly[day_index][var] = weekly[day_index].get(var, False) or completed

    # convert defaultdicts to normal dicts
    return [dict(d) for d in weekly]


class DisplayTruthTableAPIView(APIView):
    def post(self, request):
        serializer = DisplayTruthTableSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        # 1) Load activities JSON if needed (same as previous)
        activities_json = None
        activities_path = getattr(settings, 'TRUTHTRACKER_ACTIVITIES_JSON', None)
        if not activities_path:
            activities_path = Path(settings.BASE_DIR) / 'data' / 'habit_activities_real_emoji.json'
        try:
            with open(activities_path, 'r', encoding='utf-8') as fh:
                activities_json = json.load(fh)
        except Exception:
            activities_json = None

        # If request provided activity_vars, use them; else build from activities JSON
        activity_vars = data.get('activity_vars')
        if not activity_vars:
            if activities_json:
                # build mapping activity-id -> var_name (underscored)
                def var_name_from_id(slug): return slug.replace('-', '_')
                activity_vars = {a['id']: var_name_from_id(a['id']) for a in activities_json}
            else:
                activity_vars = {}

        # Convert entries -> weekly_log if entries provided
        weekly_log = data.get('weekly_log')
        if not weekly_log and data.get('entries'):
            weekly_log = _entries_to_weekly_log(data['entries'], activity_vars)

        # If still no weekly_log -> error
        if not weekly_log:
            return Response({'detail': 'weekly_log could not be determined.'}, status=status.HTTP_400_BAD_REQUEST)

        # now reuse your previous logic: load rules JSON if needed, compute truth tables, etc.
        # --- load rules (same fallback mechanism as before) ---
        rules_payload = data.get('rules')
        rules_by_day = None
        rules_path = getattr(settings, 'TRUTHTRACKER_RULES_JSON', None)
        if not rules_path:
            rules_path = Path(settings.BASE_DIR) / 'data' / 'rules_by_day_random.json'
        try:
            with open(rules_path, 'r', encoding='utf-8') as fh:
                rules_json = json.load(fh)
        except Exception:
            rules_json = None

        if rules_payload:
            if isinstance(rules_payload, dict):
                rules_by_day = rules_payload
            elif isinstance(rules_payload, list):
                rules_by_day = {d: rules_payload for d in DAYS_ORDER}
            else:
                return Response({'detail': 'Invalid rules format'}, status=status.HTTP_400_BAD_REQUEST)
        else:
            if rules_json and isinstance(rules_json, dict) and 'rules_by_day' in rules_json:
                rules_by_day = rules_json['rules_by_day']
            elif rules_json and isinstance(rules_json, dict):
                rules_by_day = rules_json
            else:
                return Response({'detail': 'No rules available'}, status=status.HTTP_400_BAD_REQUEST)

        # Precompute truth tables for all rules
        all_rules = set()
        for d in DAYS_ORDER:
            day_rules = rules_by_day.get(d, [])
            if isinstance(day_rules, list):
                all_rules.update(day_rules)

        rule_truth_tables = {}
        rule_variables = {}
        for rule in all_rules:
            table, variables = utils.generate_truth_table_for_rule(rule)
            rule_truth_tables[rule] = table
            rule_variables[rule] = variables

        # Build proposition map (var_name -> "category-<Activity Name>")
        proposition_map = {}
        if activities_json:
            id_lookup = {a['id']: a for a in activities_json}
            for act_id, var in activity_vars.items():
                act = id_lookup.get(act_id)
                proposition_map[var] = f"category-{act['name']}" if act else var
        else:
            for var in activity_vars.values():
                proposition_map[var] = var

        # Evaluate per day (same as previously)
        out = {}
        for idx, day in enumerate(DAYS_ORDER):
            daily = weekly_log[idx]
            day_items = []
            for rule in rules_by_day.get(day, []):
                truth_table = rule_truth_tables.get(rule, [])
                vars_for_rule = rule_variables.get(rule, [])

                mapped_truth_table = []
                for row in truth_table:
                    mapped_row = { proposition_map.get(var, var): int(row[var]) for var in vars_for_rule }
                    mapped_row['result'] = int(row['result'])
                    mapped_truth_table.append(mapped_row)

                day_assignment_mapped = { proposition_map.get(var, var): int(daily.get(var, False)) for var in vars_for_rule }
                satisfied = utils.evaluate_rule_on_day(rule, daily)

                day_items.append({
                    'rule': rule,
                    'proposition_map': { var: proposition_map.get(var, var) for var in vars_for_rule },
                    'truth_table': mapped_truth_table,
                    'day_assignment': day_assignment_mapped,
                    'satisfied': bool(satisfied),
                })
            out[day] = day_items

        return Response(out, status=status.HTTP_200_OK)

