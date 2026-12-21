from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
min_arrows = _kata.min_arrows

def test_examples_1():
    assert min_arrows([[10, 16], [2, 8], [1, 6], [7, 12]]) == 2


def test_examples_2():
    assert min_arrows([[1, 2], [3, 4]]) == 2


def test_examples_3():
    assert min_arrows([]) == 0

def test_shared_endpoint_is_one_arrow():
    balloons = [[1, 2], [2, 3]]
    assert min_arrows(balloons) == 1
    assert balloons == [[1, 2], [2, 3]]

def test_a_wide_balloon_does_not_cover_a_gap():
    balloons = [[1, 10], [2, 3], [4, 5]]
    assert min_arrows(balloons) == 2
    assert balloons == [[1, 10], [2, 3], [4, 5]]
    famous = [[10, 16], [2, 8], [1, 6], [7, 12]]
    assert min_arrows(famous) == 2
    assert famous == [[10, 16], [2, 8], [1, 6], [7, 12]]
