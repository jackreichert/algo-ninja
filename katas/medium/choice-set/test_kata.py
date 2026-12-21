from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
choice_set = _kata.choice_set

def test_examples():
    assert choice_set([1, 2, 2]) == [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]
    assert choice_set([]) == [[]]

def test_repeated_value_once():
    assert choice_set([2, 2]) == [[], [2], [2, 2]]
    assert choice_set([1, 1]) == [[], [1], [1, 1]]
