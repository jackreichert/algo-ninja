from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
digit_words = _kata.digit_words

def test_examples_1():
    assert digit_words("23") == ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]


def test_examples_2():
    assert digit_words("") == []


def test_examples_3():
    assert digit_words("7") == ["p", "q", "r", "s"]

def test_four_letters_and_one_key_1():
    assert digit_words("9") == ["w", "x", "y", "z"]


def test_four_letters_and_one_key_2():
    assert digit_words("2") == ["a", "b", "c"]
