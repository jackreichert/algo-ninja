from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

rising_run = kata.rising_run


def test_examples_1():
    assert rising_run([3, 1, 2, 1, 8]) == 3


def test_examples_2():
    assert rising_run([1, 2, 2, 3]) == 3


def test_examples_3():
    assert rising_run([5, 4, 3]) == 1


def test_examples_4():
    assert rising_run([]) == 0


def test_longer_1():
    assert rising_run([1, 3, 2, 4]) == 3


def test_longer_2():
    assert rising_run([1, 1, 1]) == 1
