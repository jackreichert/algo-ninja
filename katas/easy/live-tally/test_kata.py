from pathlib import Path

from dojo.loader import load_kata

live_tally = load_kata(Path(__file__).parent).live_tally


def test_examples():
    assert live_tally([]) == 0
    assert live_tally(["arm", "tick", "tick", "drop"]) == 2
    assert live_tally(["arm", "tick"]) == 1
    assert live_tally(["tick"]) is None
    assert live_tally(["drop"]) is None
    assert live_tally(["arm", "arm"]) is None
    assert live_tally(["arm", "drop", "tick"]) is None
    assert live_tally(["arm", "tick", "drop", "arm", "tick", "tick"]) == 3


def test_stretches():
    assert live_tally(["arm"]) == 0
    assert live_tally(["arm", "drop"]) == 0
    assert live_tally(["arm", "tick", "tick", "tick", "drop", "arm"]) == 3
    assert live_tally(["arm", "drop", "arm", "drop"]) == 0
    assert live_tally(["arm", "tick", "drop", "drop"]) is None
    assert live_tally(["arm", "tick", "arm"]) is None
    assert live_tally(["tick", "arm"]) is None
    assert live_tally(["arm", "tock"]) is None
    assert live_tally(["Arm"]) is None


def test_leaves_the_log_unchanged():
    events = ["arm", "tick", "nope"]
    assert live_tally(events) is None
    assert events == ["arm", "tick", "nope"]
