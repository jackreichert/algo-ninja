from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
hull_points = _kata.hull_points

def test_examples_1():
    assert hull_points([[0, 0], [0, 2], [2, 0], [2, 2], [1, 1]]) == [[0, 0], [2, 0], [2, 2], [0, 2]]


def test_examples_2():
    assert hull_points([[0, 0], [1, 1], [2, 2]]) == [[0, 0], [2, 2]]

def test_starts_at_lowest_then_leftmost():
    points = [[0, 1], [1, 0], [2, 1], [1, 2]]
    assert hull_points(points) == [[1, 0], [2, 1], [1, 2], [0, 1]]
    assert points == [[0, 1], [1, 0], [2, 1], [1, 2]]
    shallow = [[0, 0], [134217724, 134217723], [134217725, 134217724]]
    assert hull_points(shallow) == [
        [0, 0],
        [134217724, 134217723],
        [134217725, 134217724],
    ]
    assert shallow == [[0, 0], [134217724, 134217723], [134217725, 134217724]]


def test_starts_at_lowest_then_leftmost_1():
    assert hull_points([]) == []


def test_starts_at_lowest_then_leftmost_2():
    assert hull_points([[4, 5]]) == [[4, 5]]
