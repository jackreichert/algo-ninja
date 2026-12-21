from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
missing_positive = _kata.missing_positive

def test_examples_1():
    assert missing_positive([1, 2, 0]) == 3


def test_examples_2():
    assert missing_positive([3, 4, -1, 1]) == 2


def test_examples_3():
    assert missing_positive([7, 8, 9]) == 1


def test_examples_4():
    assert missing_positive([]) == 1

def test_duplicates_leave_the_hole():
    values = [1, 1]
    assert missing_positive(values) == 2
    assert values == [1, 1]


def test_duplicates_leave_the_hole_1():
    assert missing_positive([2, 2]) == 1

def test_complete_prefix_and_the_input_stays():
    values = [3, 4, -1, 1]
    assert missing_positive(values) == 2
    assert values == [3, 4, -1, 1]


def test_complete_prefix_and_the_input_stays_1():
    assert missing_positive([1, 2, 3]) == 4


def test_complete_prefix_and_the_input_stays_2():
    assert missing_positive([1]) == 2
