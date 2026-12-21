from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
ring_greater = _kata.ring_greater

def test_examples_1():
    assert ring_greater([1, 2, 1]) == [2, None, 2]


def test_examples_2():
    assert ring_greater([5, 4, 3]) == [None, 5, 5]


def test_examples_3():
    assert ring_greater([1]) == [None]


def test_examples_4():
    assert ring_greater([]) == []


def test_examples_5():
    assert ring_greater([2, 2]) == [None, None]


def test_examples_6():
    assert ring_greater([1, 2, 3, 4, 3]) == [2, 3, 4, None, 4]

def test_wraps_negatives_and_leaves_the_list_unchanged():
    values = [-1, -3, -2]
    assert ring_greater(values) == [None, -2, -1]
    assert values == [-1, -3, -2]


def test_wraps_negatives_and_leaves_the_list_unchanged_1():
    assert ring_greater([3, 1, 2]) == [None, 2, 3]
