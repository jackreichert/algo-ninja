from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
queen_board = _kata.queen_board

def test_examples_1():
    assert queen_board(4) == 2


def test_examples_2():
    assert queen_board(1) == 1


def test_examples_3():
    assert queen_board(2) == 0


def test_examples_4():
    assert queen_board(8) == 92


def test_examples_5():
    assert queen_board(0) == 1

def test_edges_1():
    assert queen_board(3) == 0


def test_edges_2():
    assert queen_board(5) == 10
