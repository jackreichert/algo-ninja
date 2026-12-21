import os
import random
from pathlib import Path

from dojo.loader import load_kata

bucket_sort = load_kata(Path(__file__).parent).bucket_sort


def test_is_hand_written():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    for banned in ("sorted(", ".sort(", "heapq"):
        assert banned not in source


def test_orders_and_leaves_the_input():
    samples = [[], [0], [0, 0], [2, 1], [1, 2, 2, 1], [5, 1, 4, 2, 8], [9, 8, 7, 6], [1, 2, 3, 4]]
    for sample in samples:
        snapshot = sample.copy()
        result = bucket_sort(sample)
        assert result == sorted(snapshot)
        assert sample == snapshot
        if result is sample:
            raise AssertionError(
                "Return a new list. This result is the input object itself: "
                + repr(sample)
            )


def test_a_longer_list():
    rng = random.Random(0)
    values = [rng.randint(0, 40) for _ in range(50)]
    snapshot = values.copy()
    result = bucket_sort(values)
    assert result == sorted(snapshot)
    assert values == snapshot
    if result is values:
        raise AssertionError(
            "Return a new list. This result is the input object itself."
        )


def test_rejects_negatives():
    import pytest

    with pytest.raises(ValueError):
        bucket_sort([-1, 2])
    with pytest.raises(ValueError):
        bucket_sort([1, -1])


def test_public_example_1():
    assert bucket_sort([8, 1, 4, 9, 2]) == [1, 2, 4, 8, 9]


def test_public_example_2():
    assert bucket_sort([0, 0, 3]) == [0, 0, 3]


def test_public_example_3():
    assert bucket_sort([]) == []
