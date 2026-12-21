from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
ticket_loop = _kata.ticket_loop

def test_examples():
    tickets = [["JFK", "SFO"], ["JFK", "ATL"], ["SFO", "ATL"], ["ATL", "JFK"], ["ATL", "SFO"]]
    assert ticket_loop(tickets) == ["JFK", "ATL", "JFK", "SFO", "ATL", "SFO"]
    assert tickets == [["JFK", "SFO"], ["JFK", "ATL"], ["SFO", "ATL"], ["ATL", "JFK"], ["ATL", "SFO"]]


def test_examples_1():
    assert ticket_loop([["MUC", "LHR"], ["JFK", "MUC"], ["SFO", "SJC"], ["LHR", "SFO"]]) == ["JFK", "MUC", "LHR", "SFO", "SJC"]

def test_edges_1():
    assert ticket_loop([["JFK", "A"]]) == ["JFK", "A"]


def test_edges_2():
    assert ticket_loop([["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]]) == ["JFK", "NRT", "JFK", "KUL"]


def test_public_example_2():
    assert ticket_loop([['JFK', 'SFO'], ['JFK', 'ATL'], ['SFO', 'ATL'], ['ATL', 'JFK'], ['ATL', 'SFO']]) == ['JFK', 'ATL', 'JFK', 'SFO', 'ATL', 'SFO']
