from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
rotated_min = _kata.rotated_min

def test_examples():
    assert rotated_min([3, 4, 5, 1, 2]) == 1
    assert rotated_min([2, 1]) == 1
    assert rotated_min([1]) == 1
    assert rotated_min([1, 2, 3]) == 1

def test_pivot_near_the_end():
    assert rotated_min([4, 5, 6, 7, 0, 1, 2]) == 0
    assert rotated_min([2, 3, 4, 5, 1]) == 1
