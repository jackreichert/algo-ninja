from pathlib import Path

from dojo.loader import load_kata

three_sum = load_kata(Path(__file__).parent).three_sum


def test_examples():
    raw = [-1, 0, 1, 2, -1, -4]
    assert three_sum(raw) == [[-1, -1, 2], [-1, 0, 1]]
    assert raw == [-1, 0, 1, 2, -1, -4]


def test_examples_1():
    assert three_sum([]) == []


def test_examples_2():
    assert three_sum([0, 0, 0]) == [[0, 0, 0]]


def test_examples_3():
    assert three_sum([0, 0, 0, 0]) == [[0, 0, 0]]


def test_examples_4():
    assert three_sum([1, 2, 3]) == []


def test_examples_5():
    assert three_sum([-2, 0, 0, 2, 2]) == [[-2, 0, 2]]


def test_duplicates_collapse_1():
    assert three_sum([1, -1, 0, 0, 1, -1]) == [[-1, 0, 1]]


def test_duplicates_collapse_2():
    assert three_sum([0, 0]) == []


def test_duplicates_collapse_3():
    assert three_sum([-1, -1, 2]) == [[-1, -1, 2]]


def test_overlapping_triplets_with_repeated_values():
    assert three_sum([-2, -2, 0, 0, 0, 2, 2]) == [[-2, 0, 2], [0, 0, 0]]


def test_public_example_1():
    assert three_sum([-1, 0, 1, 2, -1, -4]) == [[-1, -1, 2], [-1, 0, 1]]
