from pathlib import Path

from dojo.loader import load_kata

squared_sorted = load_kata(Path(__file__).parent).squared_sorted


def test_examples():
    assert squared_sorted([-4, -1, 0, 3, 10]) == [0, 1, 9, 16, 100]
    assert squared_sorted([-7, -3, 2, 3, 11]) == [4, 9, 9, 49, 121]
    assert squared_sorted([]) == []


def test_signs_and_ties():
    assert squared_sorted([-2, -1, 0, 1, 2]) == [0, 1, 1, 4, 4]
    assert squared_sorted([1, 2, 3]) == [1, 4, 9]
    assert squared_sorted([-5, -4, -1]) == [1, 16, 25]
    original = [-3, -1, 2]
    assert squared_sorted(original) == [1, 4, 9]
    assert original == [-3, -1, 2]


def test_opposite_signs_and_repeated_zeros():
    assert squared_sorted([-4, -2, 0, 0, 2, 4]) == [0, 0, 4, 4, 16, 16]
