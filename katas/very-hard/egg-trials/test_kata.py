from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
egg_trials = _kata.egg_trials

def test_examples_1():
    assert egg_trials(1, 2) == 2


def test_examples_2():
    assert egg_trials(2, 6) == 3


def test_examples_3():
    assert egg_trials(3, 14) == 4

def test_edges_1():
    assert egg_trials(1, 1) == 1


def test_edges_2():
    assert egg_trials(2, 0) == 0


def test_edges_3():
    assert egg_trials(2, 7) == 4


def test_edges_4():
    assert egg_trials(1, 5) == 5
