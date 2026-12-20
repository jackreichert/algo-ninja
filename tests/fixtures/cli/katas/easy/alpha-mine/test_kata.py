from pathlib import Path

from dojo.loader import load_kata

mark = load_kata(Path(__file__).parent).mark


def test_mark():
    assert mark() is True
