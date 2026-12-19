from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

caught_rain = kata.caught_rain


def test_examples():
    assert caught_rain([2, 0, 1, 0, 3]) == 5
    assert caught_rain([3, 0, 0, 3]) == 6
    assert caught_rain([1, 2, 3]) == 0
    assert caught_rain([1, 0, 4, 0, 2]) == 3
    assert caught_rain([2, 0, 3, 0, 4, 0, 2]) == 7
    assert caught_rain([2, 0, 3, 0, 4, 0, 2]) == 7
    assert caught_rain([]) == 0


def test_flat_and_single_dip():
    assert caught_rain([2, 2, 2]) == 0
    assert caught_rain([4, 1, 4]) == 3


def test_negative_rejected():
    import pytest
    with pytest.raises(ValueError):
        caught_rain([1, -2, 1])
