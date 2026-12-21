from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
expression_ways = _kata.expression_ways

def test_examples():
    assert expression_ways("2-1-1") == [0, 2]
    assert expression_ways("2*3-4*5") == [-34, -14, -10, 10]

def test_single_digit():
    assert expression_ways("7") == [7]
    assert expression_ways("1-2*3") == [-5, -3]
    assert expression_ways("1+2*3") == [7, 9]
