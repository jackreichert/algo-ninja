from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

needle_scan = kata.needle_scan


def test_examples():
    assert needle_scan("abcabca", "bca") == 1
    assert needle_scan("aaaa", "aa") == 0
    assert needle_scan("abc", "") == 0
    assert needle_scan("abc", "d") == -1


def test_overlap_and_longer_needle():
    assert needle_scan("aaa", "aa") == 0
    assert needle_scan("abacaba", "aca") == 2
    assert needle_scan("abc", "abcd") == -1
    assert needle_scan("", "") == 0
    assert needle_scan("éé", "é") == 0
