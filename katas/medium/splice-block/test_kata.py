from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

splice_block = kata.splice_block


def test_examples():
    assert splice_block([(1, 4), (8, 10)], (3, 9)) == [(1, 10)]
    assert splice_block([(1, 2), (5, 6)], (9, 10)) == [(1, 2), (5, 6), (9, 10)]
    assert splice_block([], (1, 2)) == [(1, 2)]


def test_touch_and_front():
    assert splice_block([(1, 2), (4, 5)], (2, 4)) == [(1, 5)]
    assert splice_block([(3, 4)], (1, 2)) == [(1, 2), (3, 4)]
    original = [(1, 2)]
    splice_block(original, (4, 5))
    assert original == [(1, 2)]


def test_bad_block():
    import pytest
    with pytest.raises(ValueError):
        splice_block([(1, 0)], (2, 3))
