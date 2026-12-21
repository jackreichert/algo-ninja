from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
shared_span = _kata.shared_span

def test_examples_1():
    assert shared_span("zxabcdezy", "yzabcdezx") == 6


def test_examples_2():
    assert shared_span("abc", "def") == 0


def test_examples_3():
    assert shared_span("", "a") == 0

def test_contiguous_not_skips_1():
    assert shared_span("ababa", "baba") == 4


def test_contiguous_not_skips_2():
    assert shared_span("aaa", "aa") == 2

def test_code_points_1():
    assert shared_span("😀", "😀") == 1


def test_code_points_2():
    assert shared_span("a😀b", "a😀b") == 3
