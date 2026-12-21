from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
queue_rebuild = _kata.queue_rebuild

def test_example():
    assert queue_rebuild([[7, 0], [4, 4], [7, 1], [5, 0], [6, 1], [5, 2]]) == [
        [5, 0],
        [7, 0],
        [5, 2],
        [6, 1],
        [4, 4],
        [7, 1],
    ]

def test_same_height_uses_the_smaller_count():
    people = [[5, 1], [5, 0]]
    assert queue_rebuild(people) == [[5, 0], [5, 1]]
    assert people == [[5, 1], [5, 0]]

def test_taller_person_between_equal_heights():
    people = [[5, 1], [5, 0], [6, 0]]
    assert queue_rebuild(people) == [[5, 0], [5, 1], [6, 0]]
    assert people == [[5, 1], [5, 0], [6, 0]]
