from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
ring_greater = _kata.ring_greater

def test_examples():
    assert ring_greater([1, 2, 1]) == [2, None, 2]
    assert ring_greater([5, 4, 3]) == [None, 5, 5]
    assert ring_greater([1]) == [None]
    assert ring_greater([]) == []
    assert ring_greater([2, 2]) == [None, None]
    assert ring_greater([1, 2, 3, 4, 3]) == [2, 3, 4, None, 4]

def test_wraps_negatives_and_leaves_the_list_unchanged():
    values = [-1, -3, -2]
    assert ring_greater(values) == [None, -2, -1]
    assert values == [-1, -3, -2]
    assert ring_greater([3, 1, 2]) == [None, 2, 3]
