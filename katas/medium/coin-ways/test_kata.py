from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
coin_ways = _kata.coin_ways

def test_examples_1():
    assert coin_ways([1, 2, 5], 5) == 4


def test_examples_2():
    assert coin_ways([2], 3) == 0


def test_examples_3():
    assert coin_ways([2], 0) == 1

def test_combinations_not_orders_1():
    assert coin_ways([1, 2], 3) == 2


def test_combinations_not_orders_2():
    assert coin_ways([], 0) == 1
