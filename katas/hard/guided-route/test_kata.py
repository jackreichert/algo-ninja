import os
from pathlib import Path

import pytest

from dojo.loader import load_kata

guided_route = load_kata(Path(__file__).parent).guided_route


def test_uses_an_estimate():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    assert "abs(" in source, "Estimate the remaining distance with the Manhattan distance."


def _relax(plan):
    rows = len(plan)
    cols = len(plan[0])
    start = None
    end = None
    for row, line in enumerate(plan):
        for col, cell in enumerate(line):
            if cell == "S":
                start = (row, col)
            elif cell == "E":
                end = (row, col)

    def enter(cell):
        return 1 if cell in ".E" else int(cell)

    dist = {start: 0}
    changed = True
    while changed:
        changed = False
        for (row, col), so_far in list(dist.items()):
            for d_row, d_col in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nxt_row = row + d_row
                nxt_col = col + d_col
                if not (0 <= nxt_row < rows and 0 <= nxt_col < cols):
                    continue
                cell = plan[nxt_row][nxt_col]
                if cell in "#S":
                    continue
                nxt = so_far + enter(cell)
                if (nxt_row, nxt_col) not in dist or nxt < dist[(nxt_row, nxt_col)]:
                    dist[(nxt_row, nxt_col)] = nxt
                    changed = True
    return dist.get(end)


def test_examples():
    plan = ["S.9", ".2E"]
    assert guided_route(plan) == 4
    assert plan == ["S.9", ".2E"]


def test_examples_1():
    assert guided_route(["S.9E", "...."]) == 5


def test_examples_2():
    assert guided_route(["SE"]) == 1


def test_examples_3():
    assert guided_route(["S#E"]) is None


def test_examples_4():
    assert guided_route(["S2E"]) == 3


def test_examples_5():
    assert guided_route(["S", "E"]) == 1


def test_examples_6():
    assert guided_route(["S9", ".E"]) == 2


def test_matches_relaxation():
    plans = [
        ["S.9", ".2E"],
        ["S.9E", "...."],
        ["S.", ".#", ".E"],
        ["S#", "#E"],
        ["S8.", ".2E"],
        ["S.2", "#.E"],
    ]
    for plan in plans:
        assert guided_route(plan) == _relax(plan)


def test_invalid():
    for plan in ([], ["S.", "E"], ["SX"], ["SS"], ["EE"], [".."], ["SEE"], [""], ["S1E"], ["S0E"]):
        with pytest.raises(ValueError):
            guided_route(plan)


def test_cheaper_longer_detour():
    assert guided_route(["S99E", "...."]) == 5


def test_public_example_1():
    assert guided_route(['S.9', '.2E']) == 4
