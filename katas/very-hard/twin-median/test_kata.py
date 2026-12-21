from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
twin_median = _kata.twin_median

def test_examples_1():
    assert twin_median([1, 3], [2]) == 2


def test_examples_2():
    assert twin_median([1, 2], [3, 4]) == 2.5


def test_examples_3():
    assert twin_median([], [1]) == 1

def test_duplicates_average():
    left = [1, 2]
    right = [1, 2]
    assert twin_median(left, right) == 1.5
    assert left == [1, 2]
    assert right == [1, 2]


def test_duplicates_average_1():
    assert twin_median([], [1, 2]) == 1.5


def test_duplicates_average_2():
    assert twin_median([1], [-2, -1, 3]) == 0


def test_duplicates_average_3():
    assert twin_median([-2, -1], []) == -1.5
