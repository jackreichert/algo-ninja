from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
queen_board = _kata.queen_board

def test_examples():
    assert queen_board(4) == 2
    assert queen_board(1) == 1
    assert queen_board(2) == 0
    assert queen_board(8) == 92
    assert queen_board(0) == 1

def test_edges():
    assert queen_board(3) == 0
    assert queen_board(5) == 10
