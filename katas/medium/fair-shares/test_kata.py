from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
fair_shares = _kata.fair_shares

def test_examples_1():
    assert fair_shares([1, 0, 2]) == 5


def test_examples_2():
    assert fair_shares([1, 2, 2]) == 4


def test_examples_3():
    assert fair_shares([3, 2, 1]) == 6


def test_examples_4():
    assert fair_shares([]) == 0

def test_edges():
    ratings = [1, 2, 2]
    assert fair_shares(ratings) == 4
    assert ratings == [1, 2, 2]


def test_edges_1():
    assert fair_shares([5]) == 1


def test_edges_2():
    assert fair_shares([1, 3, 2]) == 4
