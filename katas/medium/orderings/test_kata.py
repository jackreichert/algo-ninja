import os
from pathlib import Path

import pytest

from dojo.loader import load_kata

orderings = load_kata(Path(__file__).parent).orderings


def test_is_hand_written():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    assert "itertools" not in source


def test_examples_1():
    assert orderings([]) == [[]]


def test_examples_2():
    assert orderings([1]) == [[1]]


def test_examples_3():
    assert orderings([1, 2]) == [[1, 2], [2, 1]]


def test_examples_4():
    assert orderings([1, 2, 3]) == [
        [1, 2, 3],
        [1, 3, 2],
        [2, 1, 3],
        [2, 3, 1],
        [3, 1, 2],
        [3, 2, 1],
    ]


def test_input_order_and_copies():
    values = [3, 1, 2]
    result = orderings(values)
    assert values == [3, 1, 2]
    assert result == [
        [3, 1, 2],
        [3, 2, 1],
        [1, 3, 2],
        [1, 2, 3],
        [2, 3, 1],
        [2, 1, 3],
    ]
    assert result[0] is not values
    with pytest.raises(ValueError):
        orderings([1, 1])
    with pytest.raises(ValueError):
        orderings([2, 1, 2])


def test_public_example_4():
    assert orderings([8, 3]) == [[8, 3], [3, 8]]


def test_public_example_6():
    assert orderings([3, 1, 2]) == [[3, 1, 2], [3, 2, 1], [1, 3, 2], [1, 2, 3], [2, 3, 1], [2, 1, 3]]
