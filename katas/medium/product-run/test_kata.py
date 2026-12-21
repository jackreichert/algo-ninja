from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
product_run = _kata.product_run

def test_examples_1():
    assert product_run([2, 3, -2, 4]) == 6


def test_examples_2():
    assert product_run([-2, 0, -1]) == 0


def test_examples_3():
    assert product_run([-2]) == -2

def test_two_negatives():
    values = [-2, 3, -4]
    assert product_run(values) == 24
    assert values == [-2, 3, -4]

def test_a_later_slice_beats_the_prefix():
    values = [2, -5, 3]
    assert product_run(values) == 3
    assert values == [2, -5, 3]


def test_a_later_slice_beats_the_prefix_1():
    assert product_run([0, 2]) == 2
