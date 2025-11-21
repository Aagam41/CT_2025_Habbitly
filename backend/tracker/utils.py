import itertools
import re
import numpy as np

# ---------------- Logical Operators ----------------
def AND(a, b): return a and b
def OR(a, b): return a or b
def NOT(a): return not a
def IMPLIES(a, b): return (not a) or b
def IFF(a, b): return a == b

# ---------------- Normalization & Parsing ----------------
def normalize_operators(expr):
    if expr is None:
        return ""
    expr = expr.replace('∧', ' AND ').replace('∨', ' OR ').replace('¬', ' NOT ')
    expr = expr.replace('→', ' -> ').replace('⇒', ' -> ').replace('↔', ' <-> ')
    expr = re.sub(r'\band\b', 'AND', expr, flags=re.IGNORECASE)
    expr = re.sub(r'\bor\b', 'OR', expr, flags=re.IGNORECASE)
    expr = re.sub(r'\bnot\b', 'NOT', expr, flags=re.IGNORECASE)
    expr = expr.replace('<->', ' <-> ').replace('->', ' -> ')
    expr = re.sub(r'\s+', ' ', expr).strip()
    return expr

def tokenize(expr):
    expr = normalize_operators(expr)
    token_pattern = r'\s*(\(|\)|<->|->|AND|OR|NOT|[A-Za-z][A-Za-z0-9_]*)\s*'
    return re.findall(token_pattern, expr)

def infix_to_postfix(tokens):
    prec = {'NOT': 5, 'AND': 4, 'OR': 3, '->': 2, '<->': 1}
    assoc = {'NOT': 'right', 'AND': 'left', 'OR': 'left', '->': 'right', '<->': 'left'}
    output, stack = [], []

    for tok in tokens:
        if re.fullmatch(r'[A-Za-z][A-Za-z0-9_]*', tok) and tok not in ('AND', 'OR', 'NOT'):
            output.append(tok)
        elif tok == '(':
            stack.append(tok)
        elif tok == ')':
            while stack and stack[-1] != '(':
                output.append(stack.pop())
            if stack:
                stack.pop()
        else:
            op = tok
            while stack and stack[-1] != '(' and stack[-1] in prec:
                top = stack[-1]
                if (assoc[op] == 'left' and prec[op] <= prec[top]) or \
                   (assoc[op] == 'right' and prec[op] < prec[top]):
                    output.append(stack.pop())
                else:
                    break
            stack.append(op)
    while stack:
        output.append(stack.pop())
    return output

def postfix_to_function_call(postfix_tokens):
    stack = []
    for tok in postfix_tokens:
        if re.fullmatch(r'[A-Za-z][A-Za-z0-9_]*', tok) and tok not in ('AND','OR','NOT'):
            stack.append(tok)
        elif tok == 'NOT':
            if not stack:
                raise ValueError("Invalid expression: NOT with no operand")
            a = stack.pop()
            stack.append(f"NOT({a})")
        elif tok in ('AND','OR','->','<->'):
            if len(stack) < 2:
                raise ValueError("Invalid expression: binary op with insufficient operands")
            b, a = stack.pop(), stack.pop()
            if tok == 'AND':
                stack.append(f"AND({a},{b})")
            elif tok == 'OR':
                stack.append(f"OR({a},{b})")
            elif tok == '->':
                stack.append(f"IMPLIES({a},{b})")
            elif tok == '<->':
                stack.append(f"IFF({a},{b})")
    return stack[0] if stack else ""

def parse_to_callable_expr(expr):
    tokens = tokenize(expr)
    postfix = infix_to_postfix(tokens)
    func_call_expr = postfix_to_function_call(postfix)
    vars_set = {t for t in tokens if re.fullmatch(r'[A-Za-z][A-Za-z0-9_]*', t) and t not in ('AND','OR','NOT')}
    variables = sorted(vars_set)
    return func_call_expr, variables

# ---------------- Truth Table ----------------
def eval_callable_expr(expr_str, env):
    allowed_globals = {'AND': AND, 'OR': OR, 'NOT': NOT, 'IMPLIES': IMPLIES, 'IFF': IFF}
    # ensure env only contains booleans
    safe_env = {k: bool(v) for k,v in env.items()}
    return eval(expr_str, allowed_globals, safe_env)

def generate_truth_table_for_rule(rule_str):
    parsed_expr, variables = parse_to_callable_expr(rule_str)
    table = []
    for combo in itertools.product([False, True], repeat=len(variables)):
        env = dict(zip(variables, combo))
        try:
            result = eval_callable_expr(parsed_expr, env)
        except Exception:
            result = False
        row = {v: bool(env[v]) for v in variables}
        row['result'] = bool(result)
        table.append(row)
    return table, variables

def evaluate_rule_on_day(rule_str, daily_assignment):
    parsed_expr, _ = parse_to_callable_expr(rule_str)
    try:
        result = eval_callable_expr(parsed_expr, daily_assignment)
    except Exception:
        result = False
    return bool(result)
