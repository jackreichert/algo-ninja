from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
word_break = _kata.word_break

def test_examples():
    assert word_break("leetcode", ["leet", "code"]) is True
    assert word_break("catsandog", ["cats", "dog", "sand", "and", "cat"]) is False
    assert word_break("", ["a"]) is True

def test_shorter_word_saves_it():
    assert word_break("cars", ["car", "ca", "rs"]) is True
    assert word_break("a", []) is False
