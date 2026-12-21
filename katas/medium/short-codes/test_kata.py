from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

short_codes = kata.short_codes


def test_examples_1():
    assert short_codes([("a", 5), ("b", 2), ("c", 1)]) == 11


def test_examples_2():
    assert short_codes([("a", 4)]) == 0


def test_examples_3():
    assert short_codes([("a", 1), ("b", 1)]) == 2


def test_ties_1():
    assert short_codes([("a", 1), ("b", 1), ("c", 1), ("d", 1)]) == 8


def test_ties_2():
    assert short_codes([("a", 3), ("b", 3), ("c", 3), ("d", 3)]) == 24


def test_bad_symbols():
    import pytest

    with pytest.raises(ValueError):
        short_codes([])
    with pytest.raises(ValueError):
        short_codes([("a", 0)])
    with pytest.raises(ValueError):
        short_codes([("a", 1), ("a", 2)])
