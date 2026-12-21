from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
path_count = _kata.path_count

def test_examples():
    assert path_count(3, 7) == 28
    assert path_count(3, 2) == 3
    assert path_count(1, 1) == 1

def test_edges():
    assert path_count(1, 5) == 1
    assert path_count(5, 1) == 1
    assert path_count(2, 2) == 2
