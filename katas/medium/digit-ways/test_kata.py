from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
digit_ways = _kata.digit_ways

def test_examples_1():
    assert digit_ways("12") == 2


def test_examples_2():
    assert digit_ways("226") == 3


def test_examples_3():
    assert digit_ways("06") == 0


def test_examples_4():
    assert digit_ways("") == 1

def test_zero_and_twenty_seven_1():
    assert digit_ways("10") == 1


def test_zero_and_twenty_seven_2():
    assert digit_ways("27") == 1


def test_zero_and_twenty_seven_3():
    assert digit_ways("0") == 0

def test_long_run_of_ones():
    assert digit_ways("1" * 78) == 14472334024676221
