from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

nest_pairs = kata.nest_pairs


def test_examples():
    assert nest_pairs(2) == ["(())", "()()"]
    assert nest_pairs(1) == ["()"]
    assert nest_pairs(0) == [""]


def test_three():
    assert nest_pairs(3) == ["((()))", "(()())", "(())()", "()(())", "()()()"]


def test_negative():
    import pytest
    with pytest.raises(ValueError):
        nest_pairs(-1)
