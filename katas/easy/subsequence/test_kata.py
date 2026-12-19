from pathlib import Path

from dojo.loader import load_kata

contains_subsequence = load_kata(Path(__file__).parent).contains_subsequence


def test_examples():
    assert contains_subsequence([5, 1, 22, 25, 6, -1, 8, 10], [1, 6, -1, 10]) is True
    assert contains_subsequence([5, 1, 22, 25, 6, -1, 8, 10], [1, 6, 10, -1]) is False
    assert contains_subsequence([1, 2, 3], []) is True
    assert contains_subsequence([], [1]) is False


def test_skips_and_duplicates():
    assert contains_subsequence([1, 1, 1, 1], [1, 1]) is True
    assert contains_subsequence([1, 2, 3, 4], [1, 2, 3, 4]) is True
    assert contains_subsequence([1, 2, 3, 4], [4, 3]) is False
    assert contains_subsequence([], []) is True
    assert contains_subsequence([8], [8, 8]) is False


def test_cannot_reuse_a_match():
    assert contains_subsequence([1, 2, 1], [1, 1, 1]) is False
