from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
weave_text = _kata.weave_text

def test_examples():
    assert weave_text("aabcc", "dbbca", "aadbbcbcac") is True
    assert weave_text("aabcc", "dbbca", "aadbbbaccc") is False
    assert weave_text("", "", "") is True

def test_order_and_length():
    assert weave_text("ab", "cd", "abdc") is False
    assert weave_text("a", "", "a") is True
    assert weave_text("a", "b", "a") is False
