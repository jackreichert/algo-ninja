from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
palindrome_cuts = _kata.palindrome_cuts

def test_examples():
    assert palindrome_cuts("aab") == 1
    assert palindrome_cuts("a") == 0
    assert palindrome_cuts("abab") == 1

def test_already_or_all_singles():
    assert palindrome_cuts("") == 0
    assert palindrome_cuts("aaa") == 0
    assert palindrome_cuts("abc") == 2
