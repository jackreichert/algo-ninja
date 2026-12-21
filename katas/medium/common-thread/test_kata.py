from pathlib import Path

from dojo.loader import load_kata

common_thread = load_kata(Path(__file__).parent).common_thread


def _slow(left, right):
    if left == "" or right == "":
        return 0
    if left[0] == right[0]:
        return 1 + _slow(left[1:], right[1:])
    return max(_slow(left[1:], right), _slow(left, right[1:]))


def test_examples_1():
    assert common_thread("ace", "abcde") == 3


def test_examples_2():
    assert common_thread("axbycz", "abc") == 3


def test_examples_3():
    assert common_thread("abc", "def") == 0


def test_examples_4():
    assert common_thread("abc", "abc") == 3


def test_examples_5():
    assert common_thread("", "abc") == 0


def test_examples_6():
    assert common_thread("abc", "") == 0


def test_examples_7():
    assert common_thread("A", "a") == 0


def test_examples_8():
    assert common_thread("abc", "cba") == 1


def test_examples_9():
    assert common_thread("ac", "abc") == 2


def test_matches_the_slow_walk_on_short_labels():
    pairs = [("ace", "abcde"), ("ab", "ba"), ("xyz", "axbycz"), ("", "z"), ("aa", "a")]
    for left, right in pairs:
        assert common_thread(left, right) == _slow(left, right)


def test_skip_in_both_labels_and_count_code_points():
    assert common_thread("a😀xb", "y😀b") == 2


def test_public_example_1():
    assert common_thread('axb', 'ayb') == 2
