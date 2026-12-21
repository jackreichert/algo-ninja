from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
star_match = _kata.star_match

def test_examples_1():
    assert star_match("adceb", "*a*b") is True


def test_examples_2():
    assert star_match("acdcb", "a*c?b") is False


def test_examples_3():
    assert star_match("", "*") is True


def test_examples_4():
    assert star_match("abc", "") is False

def test_edges_1():
    assert star_match("", "") is True


def test_edges_2():
    assert star_match("", "?") is False


def test_edges_3():
    assert star_match("abc", "*") is True


def test_edges_4():
    assert star_match("abc", "a?c") is True


def test_edges_5():
    assert star_match("ab", "a") is False
