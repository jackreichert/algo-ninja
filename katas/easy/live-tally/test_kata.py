from pathlib import Path

from dojo.loader import load_kata

live_tally = load_kata(Path(__file__).parent).live_tally


def test_examples_1():
    assert live_tally([]) == 0


def test_examples_2():
    assert live_tally(["arm", "tick", "tick", "drop"]) == 2


def test_examples_3():
    assert live_tally(["arm", "tick"]) == 1


def test_examples_4():
    assert live_tally(["tick"]) is None


def test_examples_5():
    assert live_tally(["drop"]) is None


def test_examples_6():
    assert live_tally(["arm", "arm"]) is None


def test_examples_7():
    assert live_tally(["arm", "drop", "tick"]) is None


def test_examples_8():
    assert live_tally(["arm", "tick", "drop", "arm", "tick", "tick"]) == 3


def test_stretches_1():
    assert live_tally(["arm"]) == 0


def test_stretches_2():
    assert live_tally(["arm", "drop"]) == 0


def test_stretches_3():
    assert live_tally(["arm", "tick", "tick", "tick", "drop", "arm"]) == 3


def test_stretches_4():
    assert live_tally(["arm", "drop", "arm", "drop"]) == 0


def test_stretches_5():
    assert live_tally(["arm", "tick", "drop", "drop"]) is None


def test_stretches_6():
    assert live_tally(["arm", "tick", "arm"]) is None


def test_stretches_7():
    assert live_tally(["tick", "arm"]) is None


def test_stretches_8():
    assert live_tally(["arm", "tock"]) is None


def test_stretches_9():
    assert live_tally(["Arm"]) is None


def test_leaves_the_log_unchanged():
    events = ["arm", "tick", "nope"]
    assert live_tally(events) is None
    assert events == ["arm", "tick", "nope"]
