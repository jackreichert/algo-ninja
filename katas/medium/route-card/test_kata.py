from pathlib import Path

import pytest

from dojo.loader import load_kata

route_card = load_kata(Path(__file__).parent).route_card


def test_examples():
    assert route_card("in", ["out"], [("in", "a", "mid"), ("mid", "b", "out")], "ab") is True
    assert route_card("in", ["out"], [("in", "a", "mid"), ("mid", "b", "out")], "a") is False
    assert route_card("in", ["in"], [], "") is True
    assert route_card("in", ["out"], [], "") is False
    assert route_card("in", ["out"], [("in", "a", "out")], "b") is False
    assert route_card("in", ["out"], [("in", "a", "out"), ("in", "a", "out")], "a") is True
    assert route_card("in", ["out"], [("in", "😀", "out")], "😀") is True


def test_paths():
    assert route_card("in", ["in"], [("in", "a", "in")], "aaa") is True
    assert route_card("in", ["out"], [("in", "a", "mid")], "ab") is False
    assert route_card("in", ["in"], [("in", "a", "out")], "a") is False
    assert route_card("in", [], [("in", "a", "in")], "") is False
    assert route_card("in", [], [], "a") is False
    assert route_card("in", ["out", "out"], [("in", "a", "out")], "a") is True
    assert route_card("In", ["out"], [("in", "a", "out")], "a") is False
    assert (
        route_card(
            "in",
            ["out"],
            [("in", "a", "mid"), ("mid", "😀", "near"), ("near", "b", "out")],
            "a😀b",
        )
        is True
    )


def test_bad_card_raises_before_the_marks():
    moves = [("in", "a", "out"), ("mid", "b", "out"), ("mid", "b", "gone")]
    with pytest.raises(ValueError):
        route_card("in", ["out"], moves, "a")
    with pytest.raises(ValueError):
        route_card("in", ["out"], [("in", "a", "out"), ("in", "a", "mid")], "a")
    with pytest.raises(ValueError):
        route_card("", ["out"], [], "")
    with pytest.raises(ValueError):
        route_card("in", [""], [], "")
    with pytest.raises(ValueError):
        route_card("in", ["out"], [("in", "ab", "out")], "ab")
    with pytest.raises(ValueError):
        route_card("in", ["out"], [("in", "", "out")], "")
    with pytest.raises(ValueError):
        route_card("in", ["out"], [("in", "😀😀", "out")], "😀")
    with pytest.raises(ValueError):
        route_card("in", ["out"], [["in", "a", "out"]], "a")
    with pytest.raises(ValueError):
        route_card("in", ["out"], [("", "a", "out")], "a")
    with pytest.raises(ValueError):
        route_card("in", ["out"], [("in", "a", "")], "a")
    with pytest.raises(ValueError):
        route_card("in", "out", [], "")
    with pytest.raises(ValueError):
        route_card("in", ["out"], (), "")


def test_leaves_the_card_unchanged():
    accept = ["out"]
    moves = [("in", "a", "out"), ("in", "a", "out")]
    assert route_card("in", accept, moves, "a") is True
    assert accept == ["out"]
    assert moves == [("in", "a", "out"), ("in", "a", "out")]
