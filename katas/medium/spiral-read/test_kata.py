from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
spiral_read = _kata.spiral_read

def test_examples_1():
    assert spiral_read([[1, 2, 3], [4, 5, 6], [7, 8, 9]]) == [1, 2, 3, 6, 9, 8, 7, 4, 5]


def test_examples_2():
    assert spiral_read([[1, 2, 3, 4]]) == [1, 2, 3, 4]


def test_examples_3():
    assert spiral_read([]) == []

def test_column_and_small_ring_1():
    assert spiral_read([[1], [2], [3]]) == [1, 2, 3]


def test_column_and_small_ring_2():
    assert spiral_read([[1, 2], [3, 4]]) == [1, 2, 4, 3]
