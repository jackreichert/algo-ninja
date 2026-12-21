import os
from pathlib import Path

import pytest

from dojo.loader import load_kata

ferry_load = load_kata(Path(__file__).parent).ferry_load


def test_searches_the_answer():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    assert "//" in source, "Halve the capacity range."


def _scan(weights, days):
    def packs(capacity):
        used = 1
        load = 0
        for weight in weights:
            if load + weight <= capacity:
                load += weight
            else:
                used += 1
                load = weight
        return used <= days

    capacity = max(weights)
    while not packs(capacity):
        capacity += 1
    return capacity


def test_examples():
    weights = [4, 2, 8, 1, 3, 5]
    snapshot = weights.copy()
    for days in range(1, len(weights) + 1):
        assert ferry_load(weights, days) == _scan(weights, days)
    assert weights == snapshot


def test_examples_1():
    assert ferry_load([1, 2, 3, 4, 5], 3) == 6


def test_examples_2():
    assert ferry_load([1, 2, 3, 4, 5], 1) == 15


def test_examples_3():
    assert ferry_load([1, 2, 3, 4, 5], 5) == 5


def test_examples_4():
    assert ferry_load([3, 2, 2, 4, 1, 4], 3) == 6


def test_examples_5():
    assert ferry_load([10], 1) == 10


def test_invalid():
    with pytest.raises(ValueError):
        ferry_load([], 1)
    with pytest.raises(ValueError):
        ferry_load([1, 0], 1)
    with pytest.raises(ValueError):
        ferry_load([1, -2], 1)
    with pytest.raises(ValueError):
        ferry_load([1, 2], 0)
    with pytest.raises(ValueError):
        ferry_load([1, 2], 3)


def test_order_prevents_perfect_split():
    assert ferry_load([4, 4, 2, 2], 2) == 8
