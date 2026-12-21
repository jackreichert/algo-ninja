from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
tree_width = _kata.tree_width

def test_examples():
    assert tree_width([1, [2, [4, None, None], [5, None, None]], [3, None, None]]) == 3
    assert tree_width(None) == 0
    assert tree_width([1, None, None]) == 0

def test_bend_below_the_root():
    root = [1, [2, [3, [5, None, None], None], [4, None, [6, None, None]]], None]
    assert tree_width(root) == 4
    assert tree_width([1, None, [2, None, [3, None, None]]]) == 2
