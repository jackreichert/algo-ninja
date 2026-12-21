from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
counted_thread = _kata.counted_thread

def test_examples_1():
    assert counted_thread("rabbbit", "rabbit") == 3


def test_examples_2():
    assert counted_thread("abc", "") == 1


def test_examples_3():
    assert counted_thread("", "a") == 0

def test_choose_which_copies_1():
    assert counted_thread("babgbag", "bag") == 5


def test_choose_which_copies_2():
    assert counted_thread("aaa", "aa") == 3


def test_choose_which_copies_3():
    assert counted_thread("", "") == 1

def test_many_equal_letters():
    assert counted_thread("a" * 57, "a" * 25) == 9929472283517787
