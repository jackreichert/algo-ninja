from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
alien_order = _kata.alien_order

def test_examples():
    assert alien_order(["wrt", "wrf", "er", "ett", "rftt"]) == "wertf"
    assert alien_order(["z", "x"]) == "zx"
    assert alien_order(["z", "x", "z"]) == ""

def test_ordinary_tie_and_prefix():
    assert alien_order(["cba"]) == "abc"
    assert alien_order(["abc", "ab"]) == ""
    assert alien_order(["ab", "abc"]) == "abc"
    assert alien_order(["zb", "za"]) == "baz"
