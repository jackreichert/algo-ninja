from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
consecutive_run = _kata.consecutive_run

def test_examples_1():
    assert consecutive_run([100, 4, 200, 1, 3, 2]) == 4


def test_examples_2():
    assert consecutive_run([0]) == 1


def test_examples_3():
    assert consecutive_run([]) == 0

def test_duplicates_do_not_extend():
    values = [1, 1, 1]
    assert consecutive_run(values) == 1
    assert values == [1, 1, 1]


def test_duplicates_do_not_extend_1():
    assert consecutive_run([9, 1, 8, 2]) == 2

def test_negatives_and_the_input_stays():
    values = [100, 4, 200, 1, 3, 2]
    assert consecutive_run(values) == 4
    assert values == [100, 4, 200, 1, 3, 2]


def test_negatives_and_the_input_stays_1():
    assert consecutive_run([-5, -4, -3]) == 3


def test_negatives_and_the_input_stays_2():
    assert consecutive_run([-2, -1, 0, 1]) == 4
