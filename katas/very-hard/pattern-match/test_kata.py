from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
pattern_match = _kata.pattern_match

def test_examples_1():
    assert pattern_match("aa", "a") is False


def test_examples_2():
    assert pattern_match("aa", "a*") is True


def test_examples_3():
    assert pattern_match("ab", ".*") is True


def test_examples_4():
    assert pattern_match("aab", "c*a*b") is True


def test_examples_5():
    assert pattern_match("mississippi", "mis*is*p*.") is False

def test_star_may_be_empty_1():
    assert pattern_match("", "a*") is True


def test_star_may_be_empty_2():
    assert pattern_match("a", "") is False


def test_star_may_be_empty_3():
    assert pattern_match("", "") is True
