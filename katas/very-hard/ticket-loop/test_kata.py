from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
ticket_loop = _kata.ticket_loop

def test_examples():
    assert ticket_loop([["MUC", "LHR"], ["JFK", "MUC"], ["SFO", "SJC"], ["LHR", "SFO"]]) == ["JFK", "MUC", "LHR", "SFO", "SJC"]
    tickets = [["JFK", "SFO"], ["JFK", "ATL"], ["SFO", "ATL"], ["ATL", "JFK"], ["ATL", "SFO"]]
    assert ticket_loop(tickets) == ["JFK", "ATL", "JFK", "SFO", "ATL", "SFO"]
    assert tickets == [["JFK", "SFO"], ["JFK", "ATL"], ["SFO", "ATL"], ["ATL", "JFK"], ["ATL", "SFO"]]

def test_edges():
    assert ticket_loop([["JFK", "A"]]) == ["JFK", "A"]
    assert ticket_loop([["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]]) == ["JFK", "NRT", "JFK", "KUL"]
