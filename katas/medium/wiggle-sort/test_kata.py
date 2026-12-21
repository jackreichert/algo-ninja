from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
wiggle_sort = _kata.wiggle_sort

def test_examples_1():
    assert wiggle_sort([1, 5, 1, 1, 6, 4]) == [1, 6, 1, 5, 1, 4]


def test_examples_2():
    assert wiggle_sort([1, 3, 2, 2, 3, 1]) == [2, 3, 1, 3, 1, 2]


def test_examples_3():
    assert wiggle_sort([1]) == [1]

def test_odd_length_ends_on_a_valley():
    values = [1, 2, 3]
    assert wiggle_sort(values) == [2, 3, 1]
    assert values == [1, 2, 3]

def test_unsorted_example_stays():
    values = [1, 5, 1, 1, 6, 4]
    assert wiggle_sort(values) == [1, 6, 1, 5, 1, 4]
    assert values == [1, 5, 1, 1, 6, 4]
