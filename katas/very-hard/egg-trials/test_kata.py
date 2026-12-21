from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
egg_trials = _kata.egg_trials

def test_examples():
    assert egg_trials(1, 2) == 2
    assert egg_trials(2, 6) == 3
    assert egg_trials(3, 14) == 4

def test_edges():
    assert egg_trials(1, 1) == 1
    assert egg_trials(2, 0) == 0
    assert egg_trials(2, 7) == 4
    assert egg_trials(1, 5) == 5
