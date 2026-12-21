from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
two_deals = _kata.two_deals

def test_examples():
    assert two_deals([3, 3, 5, 0, 0, 3, 1, 4]) == 6
    assert two_deals([1, 2, 3, 4, 5]) == 4
    assert two_deals([7, 6, 4, 3, 1]) == 0

def test_empty_prices():
    prices = []
    assert two_deals(prices) == 0
    assert prices == []
    assert two_deals([4]) == 0

def test_best_single_trade_hides_two_deals():
    prices = [1, 2, 4, 2, 5, 7, 2, 4, 9, 0]
    assert two_deals(prices) == 13
    assert prices == [1, 2, 4, 2, 5, 7, 2, 4, 9, 0]
