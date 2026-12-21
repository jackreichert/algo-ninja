from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
gas_loop = _kata.gas_loop

def test_examples():
    gas = [1, 2, 3, 4, 5]
    cost = [3, 4, 5, 1, 2]
    assert gas_loop(gas, cost) == 3
    assert gas == [1, 2, 3, 4, 5]
    assert cost == [3, 4, 5, 1, 2]
    assert gas_loop([2, 3, 4], [3, 4, 3]) == -1
    assert gas_loop([5], [4]) == 0
    assert gas_loop([1, 1], [1, 1]) == 0

def test_edges():
    assert gas_loop([1], [2]) == -1
    assert gas_loop([5, 1, 2, 3, 4], [4, 4, 1, 5, 1]) == 4
