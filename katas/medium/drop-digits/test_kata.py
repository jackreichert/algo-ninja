from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
drop_digits = _kata.drop_digits

def test_examples():
    assert drop_digits("1432219", 3) == "1219"
    assert drop_digits("10200", 1) == "200"
    assert drop_digits("10", 2) == "0"
    assert drop_digits("112", 1) == "11"

def test_edges():
    assert drop_digits("9", 0) == "9"
    assert drop_digits("100", 1) == "0"
    assert drop_digits("10", 1) == "0"
