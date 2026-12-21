from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
gate_times = _kata.gate_times

def test_examples():
    grid = [[-1, 0, -2], [-1, -1, -1]]
    assert gate_times(grid) == [[1, 0, -2], [2, 1, 2]]
    assert grid[0][0] == -1


def test_examples_1():
    assert gate_times([[-2]]) == [[-2]]

def test_wall_blocks_the_gate_1():
    assert gate_times([[-1, -2, 0]]) == [[-1, -2, 0]]


def test_wall_blocks_the_gate_2():
    assert gate_times([[0, -1, 0]]) == [[0, 1, 0]]


def test_public_example_1():
    assert gate_times([[-1, 0, -2], [-1, -1, -1]]) == [[1, 0, -2], [2, 1, 2]]
