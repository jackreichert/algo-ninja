import os
import random
from pathlib import Path

from dojo.loader import load_kata

selection_sort = load_kata(Path(__file__).parent).selection_sort


def test_is_hand_written():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    for banned in ("sorted(", ".sort(", "heapq"):
        assert banned not in source


def test_orders_and_leaves_the_input():
    samples = [[], [1], [2, 1], [1, 2, 2, 1], [5, 4, 3, 2, 1], [1, 2, 3], [-2, 0, -2, 5, 3], [3, 3, 3]]
    for sample in samples:
        snapshot = sample.copy()
        result = selection_sort(sample)
        assert result == sorted(snapshot)
        assert sample == snapshot
        if result is sample:
            raise AssertionError(
                "Return a new list. This result is the input object itself: "
                + repr(sample)
            )


def test_a_longer_list():
    rng = random.Random(0)
    values = [rng.randint(-20, 40) for _ in range(50)]
    snapshot = values.copy()
    result = selection_sort(values)
    assert result == sorted(snapshot)
    assert values == snapshot
    if result is values:
        raise AssertionError(
            "Return a new list. This result is the input object itself."
        )


def test_a_reversed_run():
    _assert_sorted_copy(list(range(39, -1, -1)))


def test_a_repeated_block():
    _assert_sorted_copy([4, -3, 4, 0, -3, 8, 1, 2] * 6)


def _assert_sorted_copy(values: list[int]) -> None:
    snapshot = values.copy()
    result = selection_sort(values)
    expected = sorted(snapshot)
    problems: list[str] = []
    if values != snapshot:
        problems.append("input changed to " + repr(values))
    if result is values:
        problems.append("result is the input object itself")
    if isinstance(result, list) and result == expected:
        if problems:
            raise AssertionError("\n".join(problems))
        return
    problems.append(_order_problem(snapshot, expected, result))
    raise AssertionError("\n".join(problems))


def _order_problem(snapshot: list[int], expected: list[int], result: object) -> str:
    if not isinstance(result, list):
        detail = "expected a list, got " + type(result).__name__
        index = 0
    elif len(result) != len(expected):
        detail = f"length {len(result)} vs {len(expected)}"
        index = 0
    else:
        index = 0
        detail = "lists differ"
        for cursor, want in enumerate(expected):
            if result[cursor] != want:
                index = cursor
                detail = f"index {cursor}: got {result[cursor]}, expected {want}"
                break
    lines = [
        detail,
        "input:    " + repr(snapshot),
        "expected: " + repr(expected),
        "actual:   " + repr(result),
    ]
    if isinstance(result, list) and result and expected:
        lines.append("around input:    " + _around(snapshot, index))
        lines.append("around expected: " + _around(expected, index))
        lines.append("around actual:   " + _around(result, index))
    return "\n".join(lines)


def _around(items: list[int], index: int) -> str:
    start = max(index - 3, 0)
    stop = min(index + 4, len(items))
    return repr(items[start:stop]) + f" (indexes {start}..{stop - 1})"


def test_public_example_1():
    assert selection_sort([5, 1, 4, 2]) == [1, 2, 4, 5]


def test_public_example_2():
    assert selection_sort([3, 3, 1]) == [1, 3, 3]
