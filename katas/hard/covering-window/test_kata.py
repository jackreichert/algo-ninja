from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

covering_window = kata.covering_window


def test_examples():
    assert covering_window("xxayybya", "ab") == "bya"
    assert covering_window("abccba", "ab") == "ab"
    assert covering_window("abc", "aa") == ""
    assert covering_window("abc", "") == ""


def test_copies_and_leftmost():
    assert covering_window("aab", "ab") == "ab"
    assert covering_window("aba", "aa") == "aba"
    assert covering_window("ab", "ba") == "ab"
    assert covering_window("aaaa", "aa") == "aa"
