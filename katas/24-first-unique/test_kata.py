from pathlib import Path

from dojo.loader import load_kata

first_unique = load_kata(Path(__file__).parent).first_unique


def test_examples():
    assert first_unique("abacab") == "c"
    assert first_unique("aabb") is None
    assert first_unique("") is None
    assert first_unique("Aa") == "A"


def test_later_unique_and_space():
    assert first_unique("aabbc") == "c"
    assert first_unique("x") == "x"
    assert first_unique("  a ") == "a"
    assert first_unique("zzy") == "y"


def test_unique_supplementary_character():
    assert first_unique("a😀a") == "😀"
