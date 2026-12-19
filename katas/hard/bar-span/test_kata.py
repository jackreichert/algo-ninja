from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

bar_span = kata.bar_span


def test_examples():
    assert bar_span([1, 3, 2, 1]) == 4
    assert bar_span([2, 1, 2]) == 3
    assert bar_span([]) == 0


def test_equals_and_zeros():
    assert bar_span([2, 2, 2]) == 6
    assert bar_span([0, 0]) == 0
    assert bar_span([4]) == 4


def test_negative_rejected():
    import pytest
    with pytest.raises(ValueError):
        bar_span([1, -1])
