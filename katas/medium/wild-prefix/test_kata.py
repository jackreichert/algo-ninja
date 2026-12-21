from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
WildPrefix = _kata.WildPrefix

def test_examples():
    words = WildPrefix()
    words.insert("bad")
    words.insert("dad")
    assert words.search("pad") is False
    assert words.search("bad") is True
    assert words.search(".ad") is True
    assert words.search("b.") is False
    assert words.search("...") is True

def test_dot_is_one_character():
    words = WildPrefix()
    words.insert("bad")
    assert words.search("b.d") is True
    assert words.search("b.") is False
    assert words.search("") is False

def test_a_dollar_is_an_ordinary_character():
    words = WildPrefix()
    words.insert("$")
    assert words.search(".") is True
    assert words.search("") is False
    words.insert("a")
    words.insert("a$")
    assert words.search("a") is True
    assert words.search("a$") is True
    assert words.search("a.") is True
