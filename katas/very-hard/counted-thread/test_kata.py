from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
counted_thread = _kata.counted_thread

def test_examples():
    assert counted_thread("rabbbit", "rabbit") == 3
    assert counted_thread("abc", "") == 1
    assert counted_thread("", "a") == 0

def test_choose_which_copies():
    assert counted_thread("babgbag", "bag") == 5
    assert counted_thread("aaa", "aa") == 3
    assert counted_thread("", "") == 1

def test_many_equal_letters():
    assert counted_thread("a" * 57, "a" * 25) == 9929472283517787
