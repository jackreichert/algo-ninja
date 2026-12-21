from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
long_palindrome = _kata.long_palindrome

def test_examples():
    assert long_palindrome("babad") == "bab"
    assert long_palindrome("cbbd") == "bb"
    assert long_palindrome("") == ""

def test_earliest_tie():
    assert long_palindrome("ac") == "a"
    assert long_palindrome("ccc") == "ccc"
