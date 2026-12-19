from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

letter_path = kata.letter_path


def test_examples():
    board = [["A", "B"], ["C", "D"]]
    assert letter_path(board, "ABD") is True
    assert letter_path(board, "ABC") is False
    assert letter_path(board, "ABA") is False
    assert letter_path([["A"]], "") is True
    assert board == [["A", "B"], ["C", "D"]]


def test_longer_path():
    board = [["A", "B", "C"], ["D", "E", "F"], ["G", "H", "I"]]
    assert letter_path(board, "ABEHI") is True
    assert letter_path(board, "ABEHIA") is False
    assert letter_path([], "A") is False
    assert letter_path([], "") is True


def test_bad_board():
    import pytest
    with pytest.raises(ValueError):
        letter_path([["A", "BB"]], "A")
    with pytest.raises(ValueError):
        letter_path([["A", "B"], ["C"]], "A")
