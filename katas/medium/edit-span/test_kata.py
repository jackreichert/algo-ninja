from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

edit_span = kata.edit_span


def test_examples_1():
    assert edit_span("kit", "sit") == 1


def test_examples_2():
    assert edit_span("abc", "ac") == 1


def test_examples_3():
    assert edit_span("", "ab") == 2


def test_examples_4():
    assert edit_span("ab", "ab") == 0


def test_longer_and_codepoints_1():
    assert edit_span("cat", "cast") == 1


def test_longer_and_codepoints_2():
    assert edit_span("cat", "dog") == 3


def test_longer_and_codepoints_3():
    assert edit_span("a", "") == 1


def test_longer_and_codepoints_4():
    assert edit_span("é", "e") == 1


def test_longer_and_codepoints_5():
    assert edit_span("\U00010000", "\U00010000") == 0
