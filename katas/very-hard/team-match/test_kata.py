from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
team_match = _kata.team_match

def test_examples_1():
    assert team_match(3, 3, [[0, 1], [1, 0], [1, 1], [2, 2]]) == 3


def test_examples_2():
    assert team_match(2, 2, [[0, 0], [1, 0]]) == 1


def test_examples_3():
    assert team_match(1, 1, []) == 0

def test_gives_a_task_back():
    assert team_match(2, 2, [[0, 0], [0, 1], [1, 0]]) == 2
