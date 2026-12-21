from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
four_sum = _kata.four_sum

def test_examples_1():
    assert four_sum([1, 0, -1, 0, -2, 2], 0) == [[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]


def test_examples_2():
    assert four_sum([2, 2, 2, 2, 2], 8) == [[2, 2, 2, 2]]


def test_examples_3():
    assert four_sum([], 0) == []

def test_repeated_values_once():
    values = [0, 0, 0, 0]
    assert four_sum(values, 0) == [[0, 0, 0, 0]]
    assert values == [0, 0, 0, 0]


def test_repeated_values_once_1():
    assert four_sum([1, 2, 3], 100) == []
