from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
long_palindrome = _kata.long_palindrome

def test_examples_1():
    assert long_palindrome("babad") == "bab"


def test_examples_2():
    assert long_palindrome("cbbd") == "bb"


def test_examples_3():
    assert long_palindrome("") == ""

def test_earliest_tie_1():
    assert long_palindrome("ac") == "a"


def test_earliest_tie_2():
    assert long_palindrome("ccc") == "ccc"
