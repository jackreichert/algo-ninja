from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
keep_apart = _kata.keep_apart

def test_examples_1():
    assert keep_apart("ababcbacadefegdehijhklij") == [9, 7, 8]


def test_examples_2():
    assert keep_apart("a") == [1]


def test_examples_3():
    assert keep_apart("aba") == [3]


def test_examples_4():
    assert keep_apart("ab") == [1, 1]

def test_edges_1():
    assert keep_apart("") == []


def test_edges_2():
    assert keep_apart("abac") == [3, 1]


def test_edges_3():
    assert keep_apart("abc") == [1, 1, 1]
