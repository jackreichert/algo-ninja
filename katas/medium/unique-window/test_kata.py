from pathlib import Path

from dojo.loader import load_kata

longest_unique_span = load_kata(Path(__file__).parent).longest_unique_span


def test_examples_1():
    assert longest_unique_span("abcabcbb") == 3


def test_examples_2():
    assert longest_unique_span("bbbb") == 1


def test_examples_3():
    assert longest_unique_span("pwwkew") == 3


def test_examples_4():
    assert longest_unique_span("") == 0


def test_examples_5():
    assert longest_unique_span("abba") == 2


def test_edges_1():
    assert longest_unique_span("a") == 1


def test_edges_2():
    assert longest_unique_span("abcdef") == 6


def test_edges_3():
    assert longest_unique_span("dvdf") == 3


def test_edges_4():
    assert longest_unique_span("a b a") == 3


def test_edges_5():
    assert longest_unique_span("Aa") == 2


def test_repeat_behind_the_window_does_not_shrink_it_1():
    assert longest_unique_span("abca") == 3


def test_repeat_behind_the_window_does_not_shrink_it_2():
    # In "tmmzuxt", the repeated m pushes the first t outside the window.
    assert longest_unique_span("tmmzuxt") == 5


def test_repeated_supplementary_character():
    assert longest_unique_span("😀a😀b") == 3
