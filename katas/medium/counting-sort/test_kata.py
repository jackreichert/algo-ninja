import os
import random
from pathlib import Path

from dojo.loader import load_kata

counting_sort = load_kata(Path(__file__).parent).counting_sort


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
        result = counting_sort(sample)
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
    result = counting_sort(values)
    assert result == sorted(snapshot)
    assert values == snapshot
    if result is values:
        raise AssertionError(
            "Return a new list. This result is the input object itself."
        )


def test_public_example_1():
    assert counting_sort([4, 1, 3, 1, 2]) == [1, 1, 2, 3, 4]


def test_public_example_2():
    assert counting_sort([-1, 2, -1]) == [-1, -1, 2]


def test_public_example_3():
    assert counting_sort([]) == []
