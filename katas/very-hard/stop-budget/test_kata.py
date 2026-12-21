from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
stop_budget = _kata.stop_budget

def test_examples():
    flights = [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]]
    assert stop_budget(4, flights, 0, 3, 1) == 700
    assert stop_budget(4, flights, 0, 3, 0) is None


def test_examples_1():
    assert stop_budget(1, [], 0, 0, 0) == 0

def test_two_stops():
    flights = [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]]
    assert stop_budget(4, flights, 0, 3, 2) == 400

def test_a_large_price_is_reachable():
    flights = [[0, 1, 10**18]]
    assert stop_budget(2, flights, 0, 1, 0) == 10**18
    assert flights == [[0, 1, 10**18]]


def test_public_example_1():
    assert stop_budget(4, [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], 0, 3, 1) == 700


def test_public_example_2():
    assert stop_budget(4, [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], 0, 3, 0) is None
