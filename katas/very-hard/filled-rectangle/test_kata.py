from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
filled_rectangle = _kata.filled_rectangle

def test_examples():
    grid = [
        ["1", "0", "1", "0", "0"],
        ["1", "0", "1", "1", "1"],
        ["1", "1", "1", "1", "1"],
        ["1", "0", "0", "1", "0"],
    ]
    assert filled_rectangle(grid) == 6
    assert filled_rectangle([["0"]]) == 0
    assert filled_rectangle([["1", "1"], ["1", "1"]]) == 4
    assert grid[2] == ["1", "1", "1", "1", "1"]

def test_edges():
    assert filled_rectangle([]) == 0
    assert filled_rectangle([["1", "0"], ["1", "0"]]) == 2
    assert filled_rectangle([["1", "1", "1"]]) == 3
