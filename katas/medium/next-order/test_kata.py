from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
next_order = _kata.next_order

def test_examples():
    assert next_order([1, 2, 3]) == [1, 3, 2]
    assert next_order([3, 2, 1]) == [1, 2, 3]
    assert next_order([1, 1, 5]) == [1, 5, 1]
    assert next_order([1, 3, 2]) == [2, 1, 3]
    assert next_order([1, 2, 2]) == [2, 1, 2]

def test_leaves_values_unchanged():
    values = [1, 2, 3]
    assert next_order(values) == [1, 3, 2]
    assert values == [1, 2, 3]
    assert next_order([]) == []
    assert next_order([4]) == [4]
