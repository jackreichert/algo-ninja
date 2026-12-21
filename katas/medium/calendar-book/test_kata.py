from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
calendar_book = _kata.calendar_book

def test_examples_1():
    assert calendar_book([[10, 20], [15, 25], [20, 30]]) == [True, False, False]


def test_examples_2():
    assert calendar_book([[1, 2], [3, 4]]) == [True, True]

def test_earlier_slot_still_blocks():
    slots = [[1, 5], [10, 15], [2, 3]]
    assert calendar_book(slots) == [True, True, False]
    assert slots == [[1, 5], [10, 15], [2, 3]]


def test_earlier_slot_still_blocks_1():
    assert calendar_book([]) == []


def test_earlier_slot_still_blocks_2():
    assert calendar_book([[10, 20], [15, 25], [21, 25]]) == [True, False, True]
