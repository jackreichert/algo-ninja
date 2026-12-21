from pathlib import Path

from dojo.loader import load_kata

sample_kata = load_kata(Path(__file__).parent).sample_kata


def test_two_values():
    assert sample_kata([1, 2]) == 3


def test_empty():
    assert sample_kata([]) == 0


def test_edges():
    assert sample_kata([-1, 1]) == 0
