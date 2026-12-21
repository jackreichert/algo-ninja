from pathlib import Path

import pytest

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
block_reverse = _kata.block_reverse

def test_examples_1():
    assert block_reverse([1, 2, 3, 4, 5], 2) == [2, 1, 4, 3, 5]


def test_examples_2():
    assert block_reverse([1, 2, 3, 4, 5], 3) == [3, 2, 1, 4, 5]


def test_examples_3():
    assert block_reverse([1, 2, 3], 5) == [1, 2, 3]

def test_short_tail_and_bad_k():
    values = [1, 2, 3, 4]
    assert block_reverse(values, 1) == [1, 2, 3, 4]
    assert values == [1, 2, 3, 4]
    with pytest.raises(ValueError):
        block_reverse([1], 0)
