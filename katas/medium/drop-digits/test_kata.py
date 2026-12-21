from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
drop_digits = _kata.drop_digits

def test_examples_1():
    assert drop_digits("1432219", 3) == "1219"


def test_examples_2():
    assert drop_digits("10200", 1) == "200"


def test_examples_3():
    assert drop_digits("10", 2) == "0"


def test_examples_4():
    assert drop_digits("112", 1) == "11"

def test_edges_1():
    assert drop_digits("9", 0) == "9"


def test_edges_2():
    assert drop_digits("100", 1) == "0"


def test_edges_3():
    assert drop_digits("10", 1) == "0"
