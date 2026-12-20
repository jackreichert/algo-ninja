from pathlib import Path

from dojo.loader import load_kata

dock_light = load_kata(Path(__file__).parent).dock_light


def test_examples():
    assert dock_light([]) == "red"
    assert dock_light(["arrive", "clear"]) == "green"
    assert dock_light(["arrive", "clear", "leave"]) == "red"
    assert dock_light(["clear"]) is None
    assert dock_light(["arrive", "arrive"]) is None
    assert dock_light(["arrive", "leave"]) is None
    assert dock_light(["arrive", "clear", "clear"]) is None


def test_cycles_and_illegal_words():
    assert dock_light(["arrive", "clear", "leave", "arrive"]) == "amber"
    assert dock_light(["arrive", "clear", "leave"] * 3) == "red"
    assert dock_light(["leave"]) is None
    assert dock_light(["arrive", "clear", "arrive"]) is None
    assert dock_light(["green"]) is None
    assert dock_light(["Arrive"]) is None
    assert dock_light(["arrive", ""]) is None
    assert dock_light(["arrive", "clear", "leave", "clear"]) is None


def test_leaves_the_log_unchanged():
    events = ["arrive", "nope"]
    assert dock_light(events) is None
    assert events == ["arrive", "nope"]
