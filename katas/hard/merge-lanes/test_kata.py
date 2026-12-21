from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
merge_lanes = _kata.merge_lanes

def test_examples_1():
    assert merge_lanes([[1, 4, 5], [1, 3, 4], [2, 6]]) == [1, 1, 2, 3, 4, 4, 5, 6]


def test_examples_2():
    assert merge_lanes([[], [1]]) == [1]


def test_examples_3():
    assert merge_lanes([]) == []

def test_equal_heads_1():
    assert merge_lanes([[1, 3], [1, 2]]) == [1, 1, 2, 3]


def test_equal_heads_2():
    assert merge_lanes([[], []]) == []
