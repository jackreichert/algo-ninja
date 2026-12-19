from pathlib import Path

import pytest

from dojo.loader import load_kata

frequent_alerts = load_kata(Path(__file__).parent).frequent_alerts


def test_examples():
    assert frequent_alerts(["a", "b", "a", "c", "b", "a"], 2) == ["a", "b"]
    assert frequent_alerts(["b", "a"], 2) == ["a", "b"]
    assert frequent_alerts(["a", "a", "b", "b", "c"], 1) == ["a"]
    assert frequent_alerts(["a"], 0) == []
    assert frequent_alerts([], 3) == []


def test_ties_and_extra_k():
    assert frequent_alerts(["c", "b", "a"], 3) == ["a", "b", "c"]
    assert frequent_alerts(["bb", "a", "bb", "a", "ccc"], 2) == ["a", "bb"]
    assert frequent_alerts(["a", "a"], 5) == ["a"]
    assert frequent_alerts(["B", "b", "b"], 2) == ["b", "B"]


def test_negative_k():
    with pytest.raises(ValueError):
        frequent_alerts(["a"], -1)


def test_tie_at_cutoff_with_prefix_names():
    assert frequent_alerts(["app", "api", "ap", "app"], 2) == ["app", "ap"]


def test_unicode_tie_break():
    assert frequent_alerts(["😀", "Ａ"], 1) == ["Ａ"]
