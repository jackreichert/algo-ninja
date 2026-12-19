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


def test_examples():
    assert orderings([]) == [[]]
    assert orderings([1]) == [[1]]
    assert orderings([1, 2]) == [[1, 2], [2, 1]]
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
