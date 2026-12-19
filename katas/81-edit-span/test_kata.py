from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

edit_span = kata.edit_span


def test_examples():
    assert edit_span("kit", "sit") == 1
    assert edit_span("abc", "ac") == 1
    assert edit_span("", "ab") == 2
    assert edit_span("ab", "ab") == 0


def test_longer_and_codepoints():
    assert edit_span("cat", "cast") == 1
    assert edit_span("cat", "dog") == 3
    assert edit_span("a", "") == 1
    assert edit_span("é", "e") == 1
