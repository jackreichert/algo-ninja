from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
word_break = _kata.word_break

def test_examples_1():
    assert word_break("leetcode", ["leet", "code"]) is True


def test_examples_2():
    assert word_break("catsandog", ["cats", "dog", "sand", "and", "cat"]) is False


def test_examples_3():
    assert word_break("", ["a"]) is True

def test_shorter_word_saves_it_1():
    assert word_break("cars", ["car", "ca", "rs"]) is True


def test_shorter_word_saves_it_2():
    assert word_break("a", []) is False
