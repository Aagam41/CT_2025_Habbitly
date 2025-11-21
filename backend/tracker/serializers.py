# tracker/serializers.py
from rest_framework import serializers

DAY_CHOICES = {'mon':'Monday','tue':'Tuesday','wed':'Wednesday','thu':'Thursday','fri':'Friday','sat':'Saturday','sun':'Sunday',
               'monday':'Monday','tuesday':'Tuesday','wednesday':'Wednesday','thursday':'Thursday','friday':'Friday','saturday':'Saturday','sunday':'Sunday',
               'mon.':'Monday','tue.':'Tuesday'}

class LogEntrySerializer(serializers.Serializer):
    id = serializers.CharField()
    activityId = serializers.CharField()   # slug e.g. "drink-2l-water"
    day = serializers.CharField()          # 'Mon' or 'Monday' etc.
    startTime = serializers.CharField(required=False, allow_blank=True)
    endTime = serializers.CharField(required=False, allow_blank=True)
    completed = serializers.BooleanField()

    def validate_day(self, value):
        if value.strip().lower()[:3] not in {k[:3] for k in DAY_CHOICES.keys()} and value.strip().lower() not in DAY_CHOICES:
            # accept flexible formats but ensure mapping exists later
            # we won't raise here; conversion happens in view. Optionally enforce.
            return value
        return value

class DisplayTruthTableSerializer(serializers.Serializer):
    # Accept either 'entries' (list of LogEntry) OR 'weekly_log' (old format).
    entries = LogEntrySerializer(many=True, required=False)
    weekly_log = serializers.ListField(
        child=serializers.DictField(child=serializers.BooleanField()),
        min_length=7, max_length=7, required=False
    )

    # optional overrides
    activity_vars = serializers.DictField(child=serializers.CharField(), required=False)
    rules = serializers.ListField(child=serializers.CharField(), required=False)

    def validate(self, data):
        # require at least one of entries or weekly_log
        if not data.get('entries') and not data.get('weekly_log'):
            raise serializers.ValidationError("Provide either 'entries' (schedule) or 'weekly_log' (7-day mapping).")
        return data

