from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
shape_rebuild = _kata.shape_rebuild

def test_examples():
    assert shape_rebuild([3, 9, 20, 15, 7], [9, 3, 15, 20, 7]) == [3, [9, None, None], [20, [15, None, None], [7, None, None]]]
    assert shape_rebuild([], []) is None

def test_one_child():
    assert shape_rebuild([1], [1]) == [1, None, None]
    assert shape_rebuild([1, 2], [1, 2]) == [1, None, [2, None, None]]
    assert shape_rebuild([1, 2], [2, 1]) == [1, [2, None, None], None]
