from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
task_gaps = _kata.task_gaps

def test_examples_1():
    assert task_gaps(["A", "A", "A", "B", "B", "B"], 2) == 8


def test_examples_2():
    assert task_gaps(["A", "A", "A", "B", "B", "B"], 0) == 6


def test_examples_3():
    assert task_gaps([], 2) == 0

def test_one_letter_needs_idles():
    tasks = ["A", "A"]
    assert task_gaps(tasks, 2) == 4
    assert tasks == ["A", "A"]


def test_one_letter_needs_idles_1():
    assert task_gaps(["A"], 5) == 1
