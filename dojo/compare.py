"""Compare a worksheet with the reference during ``dojo submit``.

Data classes stay on the worksheet. Tests build nodes and then check identity,
for example ``merged is left``. A service class has a public method, so each
call runs on a worksheet instance and a reference instance. A method that
returns one of those instances returns another paired object, so a chained
call such as ``root.left(2).left(4)`` reaches both trees. Returning the
receiver returns the same paired object.

Arguments are copied before the worksheet runs. The reference sees that copy.
The worksheet sees the original objects. The test sees the worksheet's result.
"""

from __future__ import annotations

import copy
import math
import types
from collections.abc import Iterator, Sequence
from types import ModuleType

_MISSING = object()


def pair_modules(solution: ModuleType, reference: ModuleType) -> ModuleType:
    paired = ModuleType(f"{solution.__name__}_paired")
    for name, value in vars(solution).items():
        if name.startswith("_"):
            continue
        other = getattr(reference, name, _MISSING)
        setattr(paired, name, _pair_export(name, value, other, solution.__name__))
    return paired


def _pair_export(name: str, value: object, other: object, module_name: str) -> object:
    if isinstance(value, type) and value.__module__ == module_name:
        if _is_service(value):
            reference_type = other if isinstance(other, type) else _missing_class(name)
            return _pair_class(name, value, reference_type)
        return value
    if isinstance(value, types.FunctionType) and value.__module__ == module_name:
        reference_fn = other if callable(other) else _missing_function(name)
        return _pair_function(name, value, reference_fn)
    return value


def _is_service(cls: type) -> bool:
    for attr_name, attr in vars(cls).items():
        if attr_name.startswith("_"):
            continue
        if isinstance(attr, (types.FunctionType, classmethod, staticmethod)):
            return True
    return False


def _missing_function(name: str):
    def missing(*_args, **_kwargs):
        raise AttributeError(f"reference has no {name}")

    return missing


def _missing_class(name: str) -> type:
    def __init__(self, *_args, **_kwargs):
        raise AttributeError(f"reference has no {name}")

    return type(f"Missing{name}", (), {"__init__": __init__})


def _pair_function(name: str, solution_fn, reference_fn):
    def paired(*args, **kwargs):
        return _call_both(
            name,
            lambda call_args, call_kwargs: solution_fn(*call_args, **call_kwargs),
            lambda call_args, call_kwargs: reference_fn(*call_args, **call_kwargs),
            args,
            kwargs,
        )

    paired.__name__ = name
    paired.__qualname__ = name
    return paired


def _pair_class(name: str, solution_cls: type, reference_cls: type) -> type:
    method_names = [
        attr_name
        for attr_name, attr in vars(solution_cls).items()
        if not attr_name.startswith("_")
        and isinstance(attr, (types.FunctionType, classmethod, staticmethod))
    ]
    # The methods close over this cell. It is filled once the paired type exists.
    paired_cell: list[type] = []

    def __init__(self, *args, **kwargs):
        boxes: dict[str, object] = {}

        def build_solution(call_args, call_kwargs):
            boxes["solution"] = solution_cls(*call_args, **call_kwargs)

        def build_reference(call_args, call_kwargs):
            boxes["reference"] = reference_cls(*call_args, **call_kwargs)

        _call_both(name, build_solution, build_reference, args, kwargs)
        self._solution = boxes["solution"]
        self._reference = boxes["reference"]

    def __repr__(self) -> str:
        return repr(self._solution)

    namespace: dict[str, object] = {"__init__": __init__, "__repr__": __repr__}
    for method_name in method_names:
        namespace[method_name] = _paired_method(
            name,
            method_name,
            solution_cls,
            reference_cls,
            paired_cell,
        )
    paired = type(name, (), namespace)
    paired.__qualname__ = name
    paired_cell.append(paired)
    return paired


def _paired_method(
    class_name: str,
    method_name: str,
    solution_cls: type,
    reference_cls: type,
    paired_cell: list[type],
):
    label = f"{class_name}.{method_name}"

    def method(self, *args, **kwargs):
        cloned_args, cloned_kwargs = _clone_call(args, kwargs)
        solution_error, solution_result = _invoke(
            lambda call_args, call_kwargs: getattr(self._solution, method_name)(
                *call_args, **call_kwargs
            ),
            args,
            kwargs,
        )
        reference_error, reference_result = _invoke(
            lambda call_args, call_kwargs: getattr(self._reference, method_name)(
                *call_args, **call_kwargs
            ),
            cloned_args,
            cloned_kwargs,
        )
        if solution_error is not None and reference_error is not None:
            if type(solution_error) is type(reference_error):
                raise solution_error
        elif (
            solution_error is None
            and reference_error is None
            and _same(solution_result, reference_result)
        ):
            return _rejoin(
                self,
                solution_result,
                reference_result,
                solution_cls,
                reference_cls,
                paired_cell[0],
            )
        raise AssertionError(
            f"{label} disagrees with the reference: "
            f"{_outcome(solution_error, solution_result)} vs "
            f"{_outcome(reference_error, reference_result)}"
        )

    method.__name__ = method_name
    return method


def _rejoin(proxy, solution_result, reference_result, solution_cls, reference_cls, paired_cls):
    if solution_result is proxy._solution and reference_result is proxy._reference:
        return proxy
    if isinstance(solution_result, solution_cls) and isinstance(reference_result, reference_cls):
        # Skip __init__. That constructor would build a new pair of trees.
        child = paired_cls.__new__(paired_cls)
        child._solution = solution_result
        child._reference = reference_result
        return child
    return solution_result


def _call_both(label: str, solution_call, reference_call, args, kwargs):
    cloned_args, cloned_kwargs = _clone_call(args, kwargs)
    solution_error, solution_result = _invoke(solution_call, args, kwargs)
    reference_error, reference_result = _invoke(reference_call, cloned_args, cloned_kwargs)
    if solution_error is not None and reference_error is not None:
        if type(solution_error) is type(reference_error):
            raise solution_error
    elif solution_error is None and reference_error is None and _same(solution_result, reference_result):
        return solution_result
    raise AssertionError(
        f"{label} disagrees with the reference: "
        f"{_outcome(solution_error, solution_result)} vs {_outcome(reference_error, reference_result)}"
    )


def _invoke(call, args, kwargs) -> tuple[Exception | None, object]:
    try:
        return None, call(args, kwargs)
    except Exception as exc:
        return exc, None


def _clone_call(args, kwargs):
    try:
        return copy.deepcopy((args, kwargs))
    except Exception as exc:
        raise AssertionError(f"Could not copy the arguments: {type(exc).__name__}") from exc


def _outcome(error: Exception | None, result: object) -> str:
    if error is not None:
        return _clip(f"raised {type(error).__name__}: {error}")
    return _brief(result)


def _brief(value: object) -> str:
    try:
        text = repr(value)
    except Exception as exc:
        text = f"<unprintable {type(value).__name__}: {type(exc).__name__}>"
    return _clip(text)


def _clip(text: str) -> str:
    if len(text) > 120:
        return text[:117] + "..."
    return text


def _same(left: object, right: object) -> bool:
    return _walk(left, right, {}, set())


def _walk(left: object, right: object, pairs: dict[int, int], rights: set[int]) -> bool:
    stack = [(left, right)]
    while stack:
        item, other = stack.pop()
        if not _accept(item, other, stack, pairs, rights):
            return False
    return True


def _accept(left: object, right: object, stack: list, pairs: dict[int, int], rights: set[int]) -> bool:
    if left is right:
        return True
    if _atomic(left) or _atomic(right):
        return _atomic(left) and _atomic(right) and _atom_equal(left, right)
    if _iterator(left) or _iterator(right):
        return _iterator(left) and _iterator(right)
    seen = pairs.get(id(left))
    if seen is not None:
        return seen == id(right)
    if id(right) in rights:
        return False
    pairs[id(left)] = id(right)
    rights.add(id(right))
    if type(left) in (list, tuple) or type(right) in (list, tuple):
        if type(left) is not type(right) or len(left) != len(right):
            return False
        stack.extend((left[index], right[index]) for index in range(len(left) - 1, -1, -1))
        return True
    if type(left) is dict or type(right) is dict:
        if type(left) is not dict or type(right) is not dict or set(left) != set(right):
            return False
        for key in left:
            stack.append((left[key], right[key]))
        return True
    if type(left) in (set, frozenset) or type(right) in (set, frozenset):
        if type(left) is not type(right) or len(left) != len(right):
            return False
        return _same_members(left, right, pairs, rights)
    left_fields = _public_fields(left)
    right_fields = _public_fields(right)
    if left_fields is not None and right_fields is not None:
        if set(left_fields) != set(right_fields):
            return False
        for key in left_fields:
            stack.append((left_fields[key], right_fields[key]))
        return True
    if type(left) is not type(right):
        return False
    try:
        return (left == right) is True
    except Exception:
        return False


def _same_members(left, right, pairs: dict[int, int], rights: set[int]) -> bool:
    pending = list(right)
    used = [False] * len(pending)
    for item in left:
        matched = False
        for index, other in enumerate(pending):
            if used[index]:
                continue
            trial_pairs = dict(pairs)
            trial_rights = set(rights)
            if _walk(item, other, trial_pairs, trial_rights):
                used[index] = True
                pairs.clear()
                pairs.update(trial_pairs)
                rights.clear()
                rights.update(trial_rights)
                matched = True
                break
        if not matched:
            return False
    return True


def _atomic(value: object) -> bool:
    return value is None or type(value) in (bool, int, float, str, bytes, bytearray, complex)


def _atom_equal(left: object, right: object) -> bool:
    if type(left) is not type(right):
        return False
    if type(left) is float and math.isnan(left) and math.isnan(right):
        return True
    return left == right


def _iterator(value: object) -> bool:
    return isinstance(value, Iterator) and not isinstance(value, Sequence)


def _public_fields(value: object) -> dict[str, object] | None:
    data = getattr(value, "__dict__", None)
    if not isinstance(data, dict):
        return None
    return {
        key: item
        for key, item in data.items()
        if not str(key).startswith("_") and not callable(item)
    }
