from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
desk_calc = _kata.desk_calc

def test_examples():
    assert desk_calc("3+2*2") == 7
    assert desk_calc(" 3/2 ") == 1
    assert desk_calc("3+5 / 2") == 5
    assert desk_calc("1-5/2") == -1

def test_edges():
    assert desk_calc("42") == 42
    assert desk_calc("14-3/2") == 13
    assert desk_calc("2*3*4") == 24
    assert desk_calc("6/2/2") == 1
    assert desk_calc("0") == 0
