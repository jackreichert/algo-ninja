from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
majority_mark = _kata.majority_mark

def test_examples_1():
    assert majority_mark([3, 2, 3]) == 3


def test_examples_2():
    assert majority_mark([2, 2, 1, 1, 1, 2, 2]) == 2

def test_single_value():
    values = [7]
    assert majority_mark(values) == 7
    assert values == [7]

def test_majority_is_not_an_endpoint():
    values = [1, 2, 2, 2, 3]
    assert majority_mark(values) == 2
    assert values == [1, 2, 2, 2, 3]
