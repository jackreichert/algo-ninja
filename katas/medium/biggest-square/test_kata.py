from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
biggest_square = _kata.biggest_square

def test_examples():
    grid = [
        ["1", "0", "1", "0", "0"],
        ["1", "0", "1", "1", "1"],
        ["1", "1", "1", "1", "1"],
        ["1", "0", "0", "1", "0"],
    ]
    assert biggest_square(grid) == 4
    assert biggest_square([["0"]]) == 0
    assert biggest_square([["1"]]) == 1
    assert grid[0] == ["1", "0", "1", "0", "0"]

def test_edges():
    assert biggest_square([]) == 0
    assert biggest_square([["1", "1"], ["1", "1"]]) == 4
    assert biggest_square([["1", "1", "1"], ["1", "1", "1"]]) == 4
