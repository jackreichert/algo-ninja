from pathlib import Path

from dojo.loader import load_kata

brackets_match = load_kata(Path(__file__).parent).brackets_match


def test_examples():
    assert brackets_match("([]){}") is True
    assert brackets_match("([)]") is False
    assert brackets_match("(") is False
    assert brackets_match("") is True
    assert brackets_match("a") is False


def test_nesting_and_order():
    assert brackets_match("{[()]}") is True
    assert brackets_match("}") is False
    assert brackets_match("()[]") is True
    assert brackets_match("([{}])") is True
    assert brackets_match("((())") is False
    assert brackets_match("())") is False
    assert brackets_match("(]") is False


def test_whitespace_inside_balanced_brackets():
    assert brackets_match("[ ]") is False
