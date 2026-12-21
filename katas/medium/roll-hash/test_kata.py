from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
roll_hash = _kata.roll_hash

def test_examples_1():
    assert roll_hash("ababa", "aba") == [0, 2]


def test_examples_2():
    assert roll_hash("aaaa", "aa") == [0, 1, 2]


def test_examples_3():
    assert roll_hash("abc", "") == []


def test_examples_4():
    assert roll_hash("abc", "abcd") == []

def test_later_hit_1():
    assert roll_hash("abcabc", "abc") == [0, 3]


def test_later_hit_2():
    assert roll_hash("abc", "z") == []
