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
    assert grid[0] == ["1", "0", "1", "0", "0"]


def test_examples_1():
    assert biggest_square([["0"]]) == 0


def test_examples_2():
    assert biggest_square([["1"]]) == 1

def test_edges_1():
    assert biggest_square([]) == 0


def test_edges_2():
    assert biggest_square([["1", "1"], ["1", "1"]]) == 4


def test_edges_3():
    assert biggest_square([["1", "1", "1"], ["1", "1", "1"]]) == 4


def test_public_example_1():
    assert biggest_square([['1', '0', '1', '0', '0'], ['1', '0', '1', '1', '1'], ['1', '1', '1', '1', '1'], ['1', '0', '0', '1', '0']]) == 4
