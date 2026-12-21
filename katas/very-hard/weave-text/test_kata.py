from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
weave_text = _kata.weave_text

def test_examples_1():
    assert weave_text("aabcc", "dbbca", "aadbbcbcac") is True


def test_examples_2():
    assert weave_text("aabcc", "dbbca", "aadbbbaccc") is False


def test_examples_3():
    assert weave_text("", "", "") is True

def test_order_and_length_1():
    assert weave_text("ab", "cd", "abdc") is False


def test_order_and_length_2():
    assert weave_text("a", "", "a") is True


def test_order_and_length_3():
    assert weave_text("a", "b", "a") is False
