from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
shared_span = _kata.shared_span

def test_examples():
    assert shared_span("zxabcdezy", "yzabcdezx") == 6
    assert shared_span("abc", "def") == 0
    assert shared_span("", "a") == 0

def test_contiguous_not_skips():
    assert shared_span("ababa", "baba") == 4
    assert shared_span("aaa", "aa") == 2

def test_code_points():
    assert shared_span("😀", "😀") == 1
    assert shared_span("a😀b", "a😀b") == 3
