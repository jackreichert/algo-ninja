from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
pattern_match = _kata.pattern_match

def test_examples():
    assert pattern_match("aa", "a") is False
    assert pattern_match("aa", "a*") is True
    assert pattern_match("ab", ".*") is True
    assert pattern_match("aab", "c*a*b") is True
    assert pattern_match("mississippi", "mis*is*p*.") is False

def test_star_may_be_empty():
    assert pattern_match("", "a*") is True
    assert pattern_match("a", "") is False
    assert pattern_match("", "") is True
