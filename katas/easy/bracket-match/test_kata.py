from pathlib import Path

from dojo.loader import load_kata

brackets_match = load_kata(Path(__file__).parent).brackets_match


def test_examples_1():
    assert brackets_match("([]){}") is True


def test_examples_2():
    assert brackets_match("([)]") is False


def test_examples_3():
    assert brackets_match("(") is False


def test_examples_4():
    assert brackets_match("") is True


def test_examples_5():
    assert brackets_match("a") is False


def test_nesting_and_order_1():
    assert brackets_match("{[()]}") is True


def test_nesting_and_order_2():
    assert brackets_match("}") is False


def test_nesting_and_order_3():
    assert brackets_match("()[]") is True


def test_nesting_and_order_4():
    assert brackets_match("([{}])") is True


def test_nesting_and_order_5():
    assert brackets_match("((())") is False


def test_nesting_and_order_6():
    assert brackets_match("())") is False


def test_nesting_and_order_7():
    assert brackets_match("(]") is False


def test_whitespace_inside_balanced_brackets():
    assert brackets_match("[ ]") is False
