from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

letter_path = kata.letter_path


def test_examples():
    board = [["A", "B"], ["C", "D"]]
    assert letter_path(board, "ABD") is True
    assert letter_path(board, "ABC") is False
    assert letter_path(board, "ABA") is False
    assert board == [["A", "B"], ["C", "D"]]


def test_examples_1():
    assert letter_path([["A"]], "") is True


def test_longer_path():
    board = [["A", "B", "C"], ["D", "E", "F"], ["G", "H", "I"]]
    assert letter_path(board, "ABEHI") is True
    assert letter_path(board, "ABEHIA") is False


def test_longer_path_1():
    assert letter_path([], "A") is False


def test_longer_path_2():
    assert letter_path([], "") is True


def test_bad_board():
    import pytest
    with pytest.raises(ValueError):
        letter_path([["A", "BB"]], "A")
    with pytest.raises(ValueError):
        letter_path([["A", "B"], ["C"]], "A")


def test_public_example_1():
    assert letter_path([['A', 'B'], ['C', 'D']], 'ABD') is True


def test_public_example_2():
    assert letter_path([['A', 'B'], ['C', 'D']], 'ABC') is False


def test_public_example_3():
    assert letter_path([['A', 'B'], ['C', 'D']], 'ABA') is False


def test_public_example_7():
    assert letter_path([['A', 'B', 'C'], ['D', 'E', 'F'], ['G', 'H', 'I']], 'ABEHI') is True


def test_public_example_8():
    assert letter_path([['A', 'B', 'C'], ['D', 'E', 'F'], ['G', 'H', 'I']], 'ABEHIA') is False
