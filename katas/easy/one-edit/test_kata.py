from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
one_edit = _kata.one_edit

def test_examples_1():
    assert one_edit("pale", "ple") is True


def test_examples_2():
    assert one_edit("pales", "pale") is True


def test_examples_3():
    assert one_edit("pale", "bale") is True


def test_examples_4():
    assert one_edit("pale", "bake") is False


def test_examples_5():
    assert one_edit("", "") is True


def test_examples_6():
    assert one_edit("a", "") is True

def test_second_mismatch_1():
    assert one_edit("ab", "ba") is False


def test_second_mismatch_2():
    assert one_edit("", "ab") is False


def test_second_mismatch_3():
    assert one_edit("abc", "abc") is True

def test_one_code_point_is_one_edit_1():
    assert one_edit("😀", "") is True


def test_one_code_point_is_one_edit_2():
    assert one_edit("😀a", "a") is True
