from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
choice_set = _kata.choice_set

def test_examples_1():
    assert choice_set([1, 2, 2]) == [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]


def test_examples_2():
    assert choice_set([]) == [[]]

def test_repeated_value_once_1():
    assert choice_set([2, 2]) == [[], [2], [2, 2]]


def test_repeated_value_once_2():
    assert choice_set([1, 1]) == [[], [1], [1, 1]]
