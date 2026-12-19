from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

refund_route = kata.refund_route


def test_examples():
    assert refund_route(3, [[0, 1, 4], [0, 2, -2]], 0, 2) == -2
    assert refund_route(3, [[0, 1, 1], [1, 2, -1], [2, 1, -1]], 0, 2) is None
    assert refund_route(1, [], 0, 0) == 0


def test_cycle_that_misses_the_goal():
    roads = [[1, 2, -1], [2, 1, -1]]
    assert refund_route(3, roads, 0, 0) == 0
    assert refund_route(3, roads, 0, 2) is None
    assert roads == [[1, 2, -1], [2, 1, -1]]
    assert refund_route(2, [[0, 1, -5]], 0, 1) == -5
    assert refund_route(1, [[0, 0, -1]], 0, 0) is None


def test_bad_roads():
    import pytest

    with pytest.raises(ValueError):
        refund_route(0, [], 0, 0)
    with pytest.raises(ValueError):
        refund_route(2, [[0, 1, 1]], 0, 4)
