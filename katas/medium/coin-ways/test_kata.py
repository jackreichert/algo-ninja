from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
coin_ways = _kata.coin_ways

def test_examples():
    assert coin_ways([1, 2, 5], 5) == 4
    assert coin_ways([2], 3) == 0
    assert coin_ways([2], 0) == 1

def test_combinations_not_orders():
    assert coin_ways([1, 2], 3) == 2
    assert coin_ways([], 0) == 1
