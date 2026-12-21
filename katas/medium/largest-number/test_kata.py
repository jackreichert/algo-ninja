from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
largest_number = _kata.largest_number

def test_examples_1():
    assert largest_number([10, 2]) == "210"


def test_examples_2():
    assert largest_number([3, 30, 34, 5, 9]) == "9534330"


def test_examples_3():
    assert largest_number([0, 0]) == "0"

def test_zero_does_not_lead():
    values = [0, 1]
    assert largest_number(values) == "10"
    assert values == [0, 1]


def test_zero_does_not_lead_1():
    assert largest_number([0]) == "0"
