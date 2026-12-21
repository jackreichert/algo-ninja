from pathlib import Path

from dojo.loader import load_kata

contains_subsequence = load_kata(Path(__file__).parent).contains_subsequence


def test_examples_1():
    assert contains_subsequence([5, 1, 22, 25, 6, -1, 8, 10], [1, 6, -1, 10]) is True


def test_examples_2():
    assert contains_subsequence([5, 1, 22, 25, 6, -1, 8, 10], [1, 6, 10, -1]) is False


def test_examples_3():
    assert contains_subsequence([1, 2, 3], []) is True


def test_examples_4():
    assert contains_subsequence([], [1]) is False


def test_skips_and_duplicates_1():
    assert contains_subsequence([1, 1, 1, 1], [1, 1]) is True


def test_skips_and_duplicates_2():
    assert contains_subsequence([1, 2, 3, 4], [1, 2, 3, 4]) is True


def test_skips_and_duplicates_3():
    assert contains_subsequence([1, 2, 3, 4], [4, 3]) is False


def test_skips_and_duplicates_4():
    assert contains_subsequence([], []) is True


def test_skips_and_duplicates_5():
    assert contains_subsequence([8], [8, 8]) is False


def test_cannot_reuse_a_match():
    assert contains_subsequence([1, 2, 1], [1, 1, 1]) is False
