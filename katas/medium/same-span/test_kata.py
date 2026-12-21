from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
same_span = _kata.same_span

def test_examples_1():
    assert same_span("aabaab") == [0, 1, 0, 3, 1, 0]


def test_examples_2():
    assert same_span("aaaa") == [0, 3, 2, 1]


def test_examples_3():
    assert same_span("") == []

def test_interior_copy_1():
    assert same_span("abab") == [0, 0, 2, 0]


def test_interior_copy_2():
    assert same_span("abc") == [0, 0, 0]
