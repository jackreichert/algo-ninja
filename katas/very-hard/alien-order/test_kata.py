from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
alien_order = _kata.alien_order

def test_examples_1():
    assert alien_order(["wrt", "wrf", "er", "ett", "rftt"]) == "wertf"


def test_examples_2():
    assert alien_order(["z", "x"]) == "zx"


def test_examples_3():
    assert alien_order(["z", "x", "z"]) == ""

def test_ordinary_tie_and_prefix_1():
    assert alien_order(["cba"]) == "abc"


def test_ordinary_tie_and_prefix_2():
    assert alien_order(["abc", "ab"]) == ""


def test_ordinary_tie_and_prefix_3():
    assert alien_order(["ab", "abc"]) == "abc"


def test_ordinary_tie_and_prefix_4():
    assert alien_order(["zb", "za"]) == "baz"
