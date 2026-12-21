from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
sealed_region = _kata.sealed_region

def test_examples():
    frame = [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]]
    assert sealed_region(frame) == [["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]]
    assert frame[1][1] == "O"
    assert sealed_region([["O"]]) == [["O"]]

def test_inner_block_is_sealed():
    grid = [["X", "X", "X", "X"], ["X", "O", "O", "X"], ["X", "O", "O", "X"], ["X", "X", "X", "X"]]
    assert sealed_region(grid) == [["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "X", "X", "X"]]
    assert sealed_region([["X", "O"], ["O", "X"]]) == [["X", "O"], ["O", "X"]]
    diagonal = [["O", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]]
    assert sealed_region(diagonal) == [["O", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]]
    assert diagonal[1][1] == "O"
