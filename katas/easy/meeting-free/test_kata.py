from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
meeting_free = _kata.meeting_free

def test_examples_1():
    assert meeting_free([[0, 30], [5, 10], [15, 20]]) is False


def test_examples_2():
    assert meeting_free([[7, 10], [2, 4]]) is True


def test_examples_3():
    assert meeting_free([]) is True

def test_shared_endpoint_conflicts():
    intervals = [[1, 2], [2, 3]]
    assert meeting_free(intervals) is False
    assert intervals == [[1, 2], [2, 3]]


def test_shared_endpoint_conflicts_1():
    assert meeting_free([[1, 2], [3, 4]]) is True

def test_unsorted_free_day_stays():
    intervals = [[7, 10], [2, 4]]
    assert meeting_free(intervals) is True
    assert intervals == [[7, 10], [2, 4]]
