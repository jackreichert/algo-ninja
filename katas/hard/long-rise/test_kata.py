from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
long_rise = _kata.long_rise

def test_examples_1():
    assert long_rise([10, 9, 2, 5, 3, 7, 101, 18]) == 4


def test_examples_2():
    assert long_rise([]) == 0


def test_examples_3():
    assert long_rise([7, 7, 7]) == 1

def test_strict_and_not_adjacent_1():
    assert long_rise([1, 3, 2, 4]) == 3


def test_strict_and_not_adjacent_2():
    assert long_rise([4, 3, 2, 1]) == 1
