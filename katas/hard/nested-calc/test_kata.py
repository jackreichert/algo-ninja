from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
nested_calc = _kata.nested_calc

def test_examples():
    assert nested_calc("(1+(4+5+2)-3)+(6+8)") == 23
    assert nested_calc("1-(2-3)") == 2
    assert nested_calc("0") == 0
    assert nested_calc("-(2+3)") == -5

def test_edges():
    assert nested_calc("2-1+1") == 2
    assert nested_calc("1-(-2)") == 3
    assert nested_calc(" (1 + 2) ") == 3
