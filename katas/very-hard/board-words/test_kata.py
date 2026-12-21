from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
board_words = _kata.board_words

def test_examples():
    board = [
        ["o", "a", "a", "n"],
        ["e", "t", "a", "e"],
        ["i", "h", "k", "r"],
        ["i", "f", "l", "v"],
    ]
    kept = [row[:] for row in board]
    assert board_words(board, ["oath", "pea", "eat", "rain"]) == ["eat", "oath"]
    assert board == kept

def test_once_and_empty():
    board = [["a", "b"], ["c", "d"]]
    assert board_words(board, ["abdc", "ab", "ab", "aa"]) == ["ab", "abdc"]


def test_once_and_empty_1():
    assert board_words([], ["a"]) == []


def test_public_example_1():
    assert board_words([['o', 'a', 'a', 'n'], ['e', 't', 'a', 'e'], ['i', 'h', 'k', 'r'], ['i', 'f', 'l', 'v']], ['oath', 'pea', 'eat', 'rain']) == ['eat', 'oath']
