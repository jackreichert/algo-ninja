from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

even_pack = kata.even_pack


def test_examples_1():
    assert even_pack([1, 2, 3]) is True


def test_examples_2():
    assert even_pack([1, 2, 5]) is False


def test_examples_3():
    assert even_pack([]) is True


def test_examples_4():
    assert even_pack([1, 5, 6]) is True


def test_zeros_and_odds_1():
    assert even_pack([0, 0]) is True


def test_zeros_and_odds_2():
    assert even_pack([1]) is False


def test_zeros_and_odds_3():
    assert even_pack([2, 2, 2]) is False


def test_negative():
    import pytest
    with pytest.raises(ValueError):
        even_pack([1, -1])
