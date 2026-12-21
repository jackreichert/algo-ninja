from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
path_count = _kata.path_count

def test_examples_1():
    assert path_count(3, 7) == 28


def test_examples_2():
    assert path_count(3, 2) == 3


def test_examples_3():
    assert path_count(1, 1) == 1

def test_edges_1():
    assert path_count(1, 5) == 1


def test_edges_2():
    assert path_count(5, 1) == 1


def test_edges_3():
    assert path_count(2, 2) == 2
