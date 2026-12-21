from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
split_load = _kata.split_load

def test_examples():
    assert split_load([7, 2, 5, 10, 8], 2) == 18
    assert split_load([1, 2, 3, 4], 4) == 4
    assert split_load([1, 2, 3, 4], 1) == 10

def test_uneven_split():
    assert split_load([1, 2, 3, 4], 2) == 6
