from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

even_pack = kata.even_pack


def test_examples():
    assert even_pack([1, 2, 3]) is True
    assert even_pack([1, 2, 5]) is False
    assert even_pack([]) is True
    assert even_pack([1, 5, 6]) is True


def test_zeros_and_odds():
    assert even_pack([0, 0]) is True
    assert even_pack([1]) is False
    assert even_pack([2, 2, 2]) is False


def test_negative():
    import pytest
    with pytest.raises(ValueError):
        even_pack([1, -1])
