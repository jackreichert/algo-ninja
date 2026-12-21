from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

covering_window = kata.covering_window


def test_examples_1():
    assert covering_window("xxayybya", "ab") == "bya"


def test_examples_2():
    assert covering_window("abccba", "ab") == "ab"


def test_examples_3():
    assert covering_window("abc", "aa") == ""


def test_examples_4():
    assert covering_window("abc", "") == ""


def test_copies_and_leftmost_1():
    assert covering_window("aab", "ab") == "ab"


def test_copies_and_leftmost_2():
    assert covering_window("aba", "aa") == "aba"


def test_copies_and_leftmost_3():
    assert covering_window("ab", "ba") == "ab"


def test_copies_and_leftmost_4():
    assert covering_window("aaaa", "aa") == "aa"
