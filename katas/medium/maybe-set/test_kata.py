from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

MaybeSet = kata.MaybeSet


def test_remembers_what_was_added():
    bag = MaybeSet(32)
    assert bag.might_contain("maple") is False
    bag.add("maple")
    assert bag.might_contain("maple") is True
    bag.add("maple")
    assert bag.might_contain("maple") is True


def test_one_slot_cannot_say_no():
    bag = MaybeSet(1)
    assert bag.might_contain("oak") is False
    bag.add("pine")
    assert bag.might_contain("oak") is True
    assert bag.might_contain("pine") is True


def test_bad_inputs():
    import pytest

    with pytest.raises(ValueError):
        MaybeSet(0)
    bag = MaybeSet(8)
    with pytest.raises(ValueError):
        bag.add(3)
