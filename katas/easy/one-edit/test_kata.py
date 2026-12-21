from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
one_edit = _kata.one_edit

def test_examples():
    assert one_edit("pale", "ple") is True
    assert one_edit("pales", "pale") is True
    assert one_edit("pale", "bale") is True
    assert one_edit("pale", "bake") is False
    assert one_edit("", "") is True
    assert one_edit("a", "") is True

def test_second_mismatch():
    assert one_edit("ab", "ba") is False
    assert one_edit("", "ab") is False
    assert one_edit("abc", "abc") is True

def test_one_code_point_is_one_edit():
    assert one_edit("😀", "") is True
    assert one_edit("😀a", "a") is True
