from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
sorted_pair = _kata.sorted_pair

def test_examples():
    assert sorted_pair([1, 2, 4, 6], 6) == [1, 2]
    assert sorted_pair([1, 2, 3, 3], 4) == [0, 3]
    assert sorted_pair([1, 1, 2], 2) == [0, 1]
    assert sorted_pair([1, 2, 3], 7) is None
    assert sorted_pair([], 0) is None
    assert sorted_pair([5], 10) is None

def test_leaves_the_list_unchanged():
    values = [1, 2, 3, 3]
    assert sorted_pair(values, 4) == [0, 3]
    assert values == [1, 2, 3, 3]
