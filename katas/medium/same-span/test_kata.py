from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
same_span = _kata.same_span

def test_examples():
    assert same_span("aabaab") == [0, 1, 0, 3, 1, 0]
    assert same_span("aaaa") == [0, 3, 2, 1]
    assert same_span("") == []

def test_interior_copy():
    assert same_span("abab") == [0, 0, 2, 0]
    assert same_span("abc") == [0, 0, 0]
