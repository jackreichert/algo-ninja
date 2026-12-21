from pathlib import Path

from dojo.loader import load_kata

phrase_palindrome = load_kata(Path(__file__).parent).phrase_palindrome


def test_panama():
    assert phrase_palindrome("A man, a plan, a canal: Panama") is True


def test_race_a_car():
    assert phrase_palindrome("race a car") is False


def test_empty():
    assert phrase_palindrome("") is True


def test_zero_letter():
    assert phrase_palindrome("0P") is False


def test_single_letter():
    assert phrase_palindrome("a") is True


def test_mixed_case():
    assert phrase_palindrome("Aa") is True


def test_different_letters():
    assert phrase_palindrome("ab") is False


def test_punctuation_only():
    assert phrase_palindrome(".,") is True


def test_middle_digit():
    assert phrase_palindrome("A b1b a") is True


def test_digits_across_punctuation():
    assert phrase_palindrome("1-a-2") is False
