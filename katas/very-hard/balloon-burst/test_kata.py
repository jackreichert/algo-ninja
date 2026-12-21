from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
balloon_burst = _kata.balloon_burst

def test_examples_1():
    assert balloon_burst([3, 1, 5, 8]) == 167


def test_examples_2():
    assert balloon_burst([1, 5]) == 10


def test_examples_3():
    assert balloon_burst([]) == 0

def test_edges():
    nums = [3, 1, 5, 8]
    assert balloon_burst(nums) == 167
    assert nums == [3, 1, 5, 8]


def test_edges_1():
    assert balloon_burst([8]) == 8
