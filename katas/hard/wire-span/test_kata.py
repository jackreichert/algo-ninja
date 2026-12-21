from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
wire_span = _kata.wire_span

def test_examples():
    assert wire_span([[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]) == 20
    assert wire_span([[0, 0]]) == 0

def test_two_points():
    assert wire_span([[0, 0], [3, 4]]) == 7
    assert wire_span([]) == 0
