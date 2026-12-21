from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
sign_ways = _kata.sign_ways

def test_examples_1():
    assert sign_ways([1, 1, 1, 1, 1], 3) == 5


def test_examples_2():
    assert sign_ways([1], 2) == 0


def test_examples_3():
    assert sign_ways([1], 1) == 1

def test_parity_blocks_1():
    assert sign_ways([1], -1) == 1


def test_parity_blocks_2():
    assert sign_ways([1, 2], 2) == 0
