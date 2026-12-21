from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
range_sums = _kata.range_sums

def test_example():
    assert range_sums([1, 3, 5], [["sum", 0, 2], ["set", 1, 2], ["sum", 0, 2]]) == [9, 8]

def test_set_replaces_and_leaves_values():
    values = [1, 3, 5]
    assert range_sums(values, [["set", 0, 0], ["sum", 0, 2]]) == [8]
    assert values == [1, 3, 5]


def test_set_replaces_and_leaves_values_1():
    assert range_sums([4], [["sum", 0, 0]]) == [4]


def test_set_replaces_and_leaves_values_2():
    assert range_sums([1, 3, 5], [["sum", 1, 1]]) == [3]


def test_set_replaces_and_leaves_values_3():
    assert range_sums([9007199254740992, 1], [["sum", 0, 1]]) == [9007199254740993]
