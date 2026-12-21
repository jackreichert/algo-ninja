from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
link_copy = _kata.link_copy

def test_examples():
    nodes = [[7, None], [13, 0], [11, 4], [10, 2], [1, 0]]
    copied = link_copy(nodes)
    assert copied == [[7, None], [13, 0], [11, 4], [10, 2], [1, 0]]
    assert copied is not nodes
    assert copied[0] is not nodes[0]
    nodes[0][0] = 99
    assert copied[0][0] == 7


def test_examples_1():
    assert link_copy([]) == []

def test_self_index():
    assert link_copy([[4, None]])[0] is not [4, None]


def test_self_index_1():
    assert link_copy([[4, 0]]) == [[4, 0]]


def test_public_example_1():
    assert link_copy([[7, None], [13, 0], [11, 4], [10, 2], [1, 0]]) == [[7, None], [13, 0], [11, 4], [10, 2], [1, 0]]
