"""Collect plain module tests. Only with pytest.raises(ValueError/KeyError) is supported."""
import ast

IMPORTS = {
    "from __future__ import annotations",
    "from dojo.loader import load_kata",
    "from pathlib import Path",
    "import os", "import pytest", "import random", "import re",
}


def py_ids(tests: str) -> list[str]:
    tree = ast.parse(tests)
    names = []
    supported_pytest = set()
    for node in ast.walk(tree):
        if isinstance(node, (ast.Import, ast.ImportFrom)) and ast.unparse(node) not in IMPORTS:
            raise ValueError(f"Unsupported Python import on line {node.lineno}")
        if isinstance(node, (ast.ClassDef, ast.AsyncFunctionDef, ast.Yield, ast.YieldFrom)):
            raise ValueError(f"Unsupported test form on line {node.lineno}")
        if isinstance(node, ast.FunctionDef) and node.name.startswith("test"):
            if (node not in tree.body or not node.name.startswith("test_")
                    or node.decorator_list or ast.unparse(node.args) or node.name in names):
                raise ValueError(f"Unsupported or duplicate Python test: {node.name}")
            names.append(node.name)
        if isinstance(node, ast.With):
            for item in node.items:
                call = item.context_expr
                if (item.optional_vars is None and isinstance(call, ast.Call)
                        and isinstance(call.func, ast.Attribute)
                        and ast.unparse(call) in ("pytest.raises(ValueError)", "pytest.raises(KeyError)")):
                    supported_pytest.add(call.func.value)
        if isinstance(node, ast.Name) and node.id == "pytest" and node not in supported_pytest:
            raise ValueError(f"Unsupported pytest usage on line {node.lineno}")
    for node in tree.body:
        if isinstance(node, ast.Assign):
            if any(not isinstance(t, ast.Name) or t.id.startswith("test") for t in node.targets):
                raise ValueError(f"Unsupported test assignment on line {node.lineno}")
        elif not isinstance(node, (ast.Import, ast.ImportFrom, ast.FunctionDef)):
            raise ValueError(f"Unsupported Python module statement on line {node.lineno}")
    if not names:
        raise ValueError("No Python tests found")
    return names


def link_examples(tests, entry, examples, case_ids):
    """Annotate direct public checks only, preserving assert and early exits."""
    import json
    lookup = {case["input"].partition("(")[2][:-1]: i for i, case in enumerate(examples)}
    case_ids.extend([None] * len(examples))
    tree = ast.parse(tests)
    for fn in tree.body:
        if not isinstance(fn, ast.FunctionDef) or not fn.name.startswith("test_"):
            continue
        for pos, stmt in enumerate(fn.body):
            if not isinstance(stmt, ast.Assert) or not isinstance(stmt.test, ast.Compare):
                continue
            expr = stmt.test
            call = expr.left
            if (len(expr.ops) != 1 or not isinstance(expr.ops[0], (ast.Eq, ast.Is))
                    or not isinstance(call, ast.Call) or not isinstance(call.func, ast.Name)
                    or call.func.id != entry or call.keywords):
                continue
            try:
                key = ", ".join(json.dumps(ast.literal_eval(arg), ensure_ascii=False, allow_nan=False)
                                for arg in call.args)
            except (ValueError, TypeError):
                continue
            if key not in lookup:
                continue
            index = lookup[key]
            if len(fn.body) != 1 or case_ids[index] is not None:
                raise ValueError(f"Give public case {index + 1} its own unique test in {entry}")
            case_ids[index] = fn.name
            wrapper = ast.parse(f"with _dojo_case({lookup[key]}) as _capture: pass").body[0]
            expr.left = ast.Call(func=ast.Name(id="_capture", ctx=ast.Load()), args=[call], keywords=[])
            wrapper.body = [stmt]
            fn.body[pos] = wrapper
    return ast.unparse(ast.fix_missing_locations(tree)) + "\n"
