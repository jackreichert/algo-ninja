from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
palindrome_count = _kata.palindrome_count

def test_examples():
    assert palindrome_count("abc") == 3
    assert palindrome_count("aaa") == 6
    assert palindrome_count("") == 0

def test_overlaps():
    assert palindrome_count("aa") == 3
    assert palindrome_count("aba") == 4
