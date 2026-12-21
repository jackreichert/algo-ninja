from pathlib import Path

from dojo.loader import load_kata

dock_light = load_kata(Path(__file__).parent).dock_light


def test_examples_1():
    assert dock_light([]) == "red"


def test_examples_2():
    assert dock_light(["arrive", "clear"]) == "green"


def test_examples_3():
    assert dock_light(["arrive", "clear", "leave"]) == "red"


def test_examples_4():
    assert dock_light(["clear"]) is None


def test_examples_5():
    assert dock_light(["arrive", "arrive"]) is None


def test_examples_6():
    assert dock_light(["arrive", "leave"]) is None


def test_examples_7():
    assert dock_light(["arrive", "clear", "clear"]) is None


def test_cycles_and_illegal_words():
    assert dock_light(["arrive", "clear", "leave"] * 3) == "red"


def test_cycles_and_illegal_words_1():
    assert dock_light(["arrive", "clear", "leave", "arrive"]) == "amber"


def test_cycles_and_illegal_words_2():
    assert dock_light(["leave"]) is None


def test_cycles_and_illegal_words_3():
    assert dock_light(["arrive", "clear", "arrive"]) is None


def test_cycles_and_illegal_words_4():
    assert dock_light(["green"]) is None


def test_cycles_and_illegal_words_5():
    assert dock_light(["Arrive"]) is None


def test_cycles_and_illegal_words_6():
    assert dock_light(["arrive", ""]) is None


def test_cycles_and_illegal_words_7():
    assert dock_light(["arrive", "clear", "leave", "clear"]) is None


def test_leaves_the_log_unchanged():
    events = ["arrive", "nope"]
    assert dock_light(events) is None
    assert events == ["arrive", "nope"]
