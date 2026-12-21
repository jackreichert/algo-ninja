from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
chain_cost = _kata.chain_cost

def test_examples_1():
    assert chain_cost([30, 35, 15, 5, 10, 20, 25]) == 15125


def test_examples_2():
    assert chain_cost([10, 20]) == 0


def test_examples_3():
    assert chain_cost([10, 20, 30]) == 6000

def test_edges():
    dims = [40, 20, 30, 10]
    assert chain_cost(dims) == 14000
    assert dims == [40, 20, 30, 10]
