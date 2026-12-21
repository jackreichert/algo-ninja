from pathlib import Path

from dojo.loader import load_kata

first_unique = load_kata(Path(__file__).parent).first_unique


def test_examples_1():
    assert first_unique("abacab") == "c"


def test_examples_2():
    assert first_unique("aabb") is None


def test_examples_3():
    assert first_unique("") is None


def test_examples_4():
    assert first_unique("Aa") == "A"


def test_later_unique_and_space_1():
    assert first_unique("aabbc") == "c"


def test_later_unique_and_space_2():
    assert first_unique("x") == "x"


def test_later_unique_and_space_3():
    assert first_unique("  a ") == "a"


def test_later_unique_and_space_4():
    assert first_unique("zzy") == "y"


def test_unique_supplementary_character():
    assert first_unique("a😀a") == "😀"
