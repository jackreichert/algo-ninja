from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
star_match = _kata.star_match

def test_examples():
    assert star_match("adceb", "*a*b") is True
    assert star_match("acdcb", "a*c?b") is False
    assert star_match("", "*") is True
    assert star_match("abc", "") is False

def test_edges():
    assert star_match("", "") is True
    assert star_match("", "?") is False
    assert star_match("abc", "*") is True
    assert star_match("abc", "a?c") is True
    assert star_match("ab", "a") is False
