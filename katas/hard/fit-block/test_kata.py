from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
fit_block = _kata.fit_block

def test_examples():
    envelopes = [[5, 4], [6, 4], [6, 7], [2, 3]]
    assert fit_block(envelopes) == 3
    assert envelopes == [[5, 4], [6, 4], [6, 7], [2, 3]]


def test_examples_1():
    assert fit_block([[1, 1], [1, 1]]) == 1


def test_examples_2():
    assert fit_block([[4, 5], [4, 6], [6, 7]]) == 2

def test_edges_1():
    assert fit_block([]) == 0


def test_edges_2():
    assert fit_block([[1, 1]]) == 1


def test_edges_3():
    assert fit_block([[5, 4], [6, 4], [6, 7], [2, 3], [7, 8]]) == 4


def test_public_example_1():
    assert fit_block([[5, 4], [6, 4], [6, 7], [2, 3]]) == 3
