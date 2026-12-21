from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
max_chunks = _kata.max_chunks

def test_examples_1():
    assert max_chunks([1, 0, 2, 3, 4]) == 4


def test_examples_2():
    assert max_chunks([4, 3, 2, 1, 0]) == 1

def test_already_sorted():
    values = [0, 1, 2]
    assert max_chunks(values) == 3
    assert values == [0, 1, 2]


def test_already_sorted_1():
    assert max_chunks([]) == 0

def test_unsorted_example_stays():
    values = [1, 0, 2, 3, 4]
    assert max_chunks(values) == 4
    assert values == [1, 0, 2, 3, 4]
