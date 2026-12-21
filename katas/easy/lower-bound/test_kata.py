from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
lower_bound = _kata.lower_bound

def test_examples_1():
    assert lower_bound([1, 2, 2, 3], 2) == 1


def test_examples_2():
    assert lower_bound([1, 2, 2, 3], 4) == 4


def test_examples_3():
    assert lower_bound([1, 2, 2, 3], 0) == 0


def test_examples_4():
    assert lower_bound([], 1) == 0

def test_first_equal_value_1():
    assert lower_bound([1, 2, 2, 3], 3) == 3
