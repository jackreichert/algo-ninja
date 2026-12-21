from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
skyline = _kata.skyline

def test_example():
    assert skyline([[2, 9, 10], [3, 7, 15], [5, 12, 12], [15, 20, 10], [19, 24, 8]]) == [
        [2, 10],
        [3, 15],
        [7, 12],
        [12, 0],
        [15, 10],
        [20, 8],
        [24, 0],
    ]

def test_flat_join_skips_a_point():
    buildings = [[0, 2, 3], [2, 5, 3]]
    assert skyline(buildings) == [[0, 3], [5, 0]]
    assert buildings == [[0, 2, 3], [2, 5, 3]]
    swapped = [[2, 5, 3], [0, 2, 3]]
    assert skyline(swapped) == [[0, 3], [5, 0]]
    assert swapped == [[2, 5, 3], [0, 2, 3]]


def test_flat_join_skips_a_point_1():
    assert skyline([]) == []
