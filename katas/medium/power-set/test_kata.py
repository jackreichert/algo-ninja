from pathlib import Path

from dojo.loader import load_kata

power_set = load_kata(Path(__file__).parent).power_set


def test_examples():
    raw = [1, 2]
    assert power_set(raw) == [[1, 2], [1], [2], []]
    assert raw == [1, 2]


def test_examples_1():
    assert power_set([1]) == [[1], []]


def test_examples_2():
    assert power_set([]) == [[]]


def test_three_and_distinct_lists():
    groups = power_set([1, 2, 3])
    assert groups == [
        [1, 2, 3],
        [1, 2],
        [1, 3],
        [1],
        [2, 3],
        [2],
        [3],
        [],
    ]
    assert len({id(group) for group in groups}) == len(groups)


def test_retain_unsorted_input_order():
    assert power_set([4, -1]) == [[4, -1], [4], [-1], []]


def test_public_example_1():
    assert power_set([1, 2]) == [[1, 2], [1], [2], []]


def test_public_example_5():
    assert power_set([1, 2, 3]) == [[1, 2, 3], [1, 2], [1, 3], [1], [2, 3], [2], [3], []]
