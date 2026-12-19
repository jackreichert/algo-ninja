from pathlib import Path

from dojo.loader import load_kata

phrase_palindrome = load_kata(Path(__file__).parent).phrase_palindrome


def test_examples():
    assert phrase_palindrome("A man, a plan, a canal: Panama") is True
    assert phrase_palindrome("race a car") is False
    assert phrase_palindrome("") is True
    assert phrase_palindrome("0P") is False


def test_edges():
    assert phrase_palindrome("a") is True
    assert phrase_palindrome("Aa") is True
    assert phrase_palindrome("ab") is False
    assert phrase_palindrome(".,") is True
    assert phrase_palindrome("A b1b a") is True


def test_digits_matter_across_punctuation():
    assert phrase_palindrome("1-a-2") is False
