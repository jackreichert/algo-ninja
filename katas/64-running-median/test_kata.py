from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

RunningMedian = kata.RunningMedian


def test_examples():
    stream = RunningMedian()
    stream.add(1)
    assert stream.median() == 1
    stream.add(2)
    assert stream.median() == 1.5
    stream.add(3)
    assert stream.median() == 2


def test_other_order_and_ties():
    stream = RunningMedian()
    stream.add(3)
    assert stream.median() == 3
    stream.add(1)
    assert stream.median() == 2
    stream.add(2)
    assert stream.median() == 2
    tied = RunningMedian()
    tied.add(5)
    tied.add(5)
    assert tied.median() == 5


def test_empty():
    import pytest

    with pytest.raises(ValueError):
        RunningMedian().median()
