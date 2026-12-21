from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
sorted_pair = _kata.sorted_pair

def test_examples_1():
    assert sorted_pair([1, 2, 4, 6], 6) == [1, 2]


def test_examples_2():
    assert sorted_pair([1, 2, 3, 3], 4) == [0, 3]


def test_examples_3():
    assert sorted_pair([1, 1, 2], 2) == [0, 1]


def test_examples_4():
    assert sorted_pair([1, 2, 3], 7) is None


def test_examples_5():
    assert sorted_pair([], 0) is None


def test_examples_6():
    assert sorted_pair([5], 10) is None

def test_leaves_the_list_unchanged():
    values = [1, 2, 3, 3]
    assert sorted_pair(values, 4) == [0, 3]
    assert values == [1, 2, 3, 3]
