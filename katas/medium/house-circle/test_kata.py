from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
house_circle = _kata.house_circle

def test_examples_1():
    assert house_circle([2, 3, 2]) == 3


def test_examples_2():
    assert house_circle([1, 2, 3, 1]) == 4


def test_examples_3():
    assert house_circle([5]) == 5


def test_examples_4():
    assert house_circle([]) == 0

def test_ends_are_neighbors_1():
    assert house_circle([5, 1, 5]) == 5


def test_ends_are_neighbors_2():
    assert house_circle([1, 2]) == 2
