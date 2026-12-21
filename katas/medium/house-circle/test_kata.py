from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
house_circle = _kata.house_circle

def test_examples():
    assert house_circle([2, 3, 2]) == 3
    assert house_circle([1, 2, 3, 1]) == 4
    assert house_circle([5]) == 5
    assert house_circle([]) == 0

def test_ends_are_neighbors():
    assert house_circle([5, 1, 5]) == 5
    assert house_circle([1, 2]) == 2
