from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
sum_picks = _kata.sum_picks

def test_examples():
    coins = [7, 2, 3, 6]
    assert sum_picks(coins, 7) == [[2, 2, 3], [7]]
    assert coins == [7, 2, 3, 6]


def test_examples_1():
    assert sum_picks([2, 3, 6, 7], 7) == [[2, 2, 3], [7]]


def test_examples_2():
    assert sum_picks([2], 1) == []


def test_examples_3():
    assert sum_picks([2], 0) == [[]]

def test_edges_1():
    assert sum_picks([2, 3, 5], 8) == [[2, 2, 2, 2], [2, 3, 3], [3, 5]]


def test_edges_2():
    assert sum_picks([], 0) == [[]]


def test_public_example_3():
    assert sum_picks([7, 2, 3, 6], 7) == [[2, 2, 3], [7]]
