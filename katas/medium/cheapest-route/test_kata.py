from pathlib import Path

import pytest

from dojo.loader import load_kata

cheapest_route = load_kata(Path(__file__).parent).cheapest_route


def _relax(towns, roads, start, end):
    graph = [[] for _ in range(towns)]
    for src, dst, cost in roads:
        graph[src].append((dst, cost))
    dist = [None] * towns
    dist[start] = 0
    changed = True
    while changed:
        changed = False
        for town, so_far in enumerate(dist):
            if so_far is None:
                continue
            for nxt, step in graph[town]:
                nxt_cost = so_far + step
                if dist[nxt] is None or nxt_cost < dist[nxt]:
                    dist[nxt] = nxt_cost
                    changed = True
    return dist[end]


def test_example():
    roads = [[0, 1, 1], [0, 2, 4], [1, 2, 1], [1, 3, 6], [2, 3, 2]]
    snapshot = [road.copy() for road in roads]
    assert cheapest_route(4, roads, 0, 3) == 4
    assert roads == snapshot
    assert cheapest_route(4, roads, 3, 3) == 0
    assert cheapest_route(4, roads, 3, 0) is None


def test_example_1():
    assert cheapest_route(3, [[0, 1, 0], [1, 2, 0]], 0, 2) == 0


def test_example_2():
    assert cheapest_route(2, [[0, 1, 5], [0, 1, 2]], 0, 1) == 2


def test_example_3():
    assert cheapest_route(2, [[0, 1, 3]], 1, 0) is None


def test_matches_relaxation():
    roads = [[0, 1, 4], [0, 2, 1], [2, 1, 1], [1, 3, 1], [2, 3, 5], [3, 4, 2]]
    for start in range(5):
        for end in range(5):
            assert cheapest_route(5, roads, start, end) == _relax(5, roads, start, end)


def test_invalid():
    with pytest.raises(ValueError):
        cheapest_route(0, [], 0, 0)
    with pytest.raises(ValueError):
        cheapest_route(2, [[0, 1, -1]], 0, 1)
    with pytest.raises(ValueError):
        cheapest_route(1, [[0, 0, -1]], 0, 0)
    with pytest.raises(ValueError):
        cheapest_route(2, [[0, 2, 1]], 0, 1)
    with pytest.raises(ValueError):
        cheapest_route(2, [[0, 1]], 0, 1)


def test_zero_cost_cycle_and_parallel_roads():
    assert cheapest_route(3, [[0, 1, 9], [0, 1, 0], [1, 0, 0], [1, 2, 2]], 0, 2) == 2


def test_reject_numeric_strings_in_roads():
    with pytest.raises(ValueError):
        cheapest_route(1, [[0, 0, "1"]], 0, 0)


def test_public_example_1():
    assert cheapest_route(4, [[0, 1, 1], [0, 2, 4], [1, 2, 1], [1, 3, 6], [2, 3, 2]], 0, 3) == 4


def test_public_example_2():
    assert cheapest_route(4, [[0, 1, 1], [0, 2, 4], [1, 2, 1], [1, 3, 6], [2, 3, 2]], 3, 3) == 0


def test_public_example_3():
    assert cheapest_route(4, [[0, 1, 1], [0, 2, 4], [1, 2, 1], [1, 3, 6], [2, 3, 2]], 3, 0) is None
