from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
two_oceans = _kata.two_oceans

def test_examples():
    heights = [
        [1, 2, 2, 3, 5],
        [3, 2, 3, 4, 4],
        [2, 4, 5, 3, 1],
        [6, 7, 1, 4, 5],
        [5, 1, 1, 2, 4],
    ]
    assert two_oceans(heights) == [[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]]
    assert heights[0][0] == 1


def test_examples_1():
    assert two_oceans([[1]]) == [[0, 0]]

def test_edges_1():
    assert two_oceans([[1, 2]]) == [[0, 0], [0, 1]]


def test_edges_2():
    assert two_oceans([[1], [2]]) == [[0, 0], [1, 0]]


def test_public_example_1():
    assert two_oceans([[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]]) == [[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]]
