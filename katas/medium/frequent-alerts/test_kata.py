from pathlib import Path

import pytest

from dojo.loader import load_kata

frequent_alerts = load_kata(Path(__file__).parent).frequent_alerts


def test_examples_1():
    assert frequent_alerts(["a", "b", "a", "c", "b", "a"], 2) == ["a", "b"]


def test_examples_2():
    assert frequent_alerts(["b", "a"], 2) == ["a", "b"]


def test_examples_3():
    assert frequent_alerts(["a", "a", "b", "b", "c"], 1) == ["a"]


def test_examples_4():
    assert frequent_alerts(["a"], 0) == []


def test_examples_5():
    assert frequent_alerts([], 3) == []


def test_ties_and_extra_k_1():
    assert frequent_alerts(["c", "b", "a"], 3) == ["a", "b", "c"]


def test_ties_and_extra_k_2():
    assert frequent_alerts(["bb", "a", "bb", "a", "ccc"], 2) == ["a", "bb"]


def test_ties_and_extra_k_3():
    assert frequent_alerts(["a", "a"], 5) == ["a"]


def test_ties_and_extra_k_4():
    assert frequent_alerts(["B", "b", "b"], 2) == ["b", "B"]


def test_negative_k():
    with pytest.raises(ValueError):
        frequent_alerts(["a"], -1)


def test_tie_at_cutoff_with_prefix_names():
    assert frequent_alerts(["app", "api", "ap", "app"], 2) == ["app", "ap"]


def test_unicode_tie_break():
    assert frequent_alerts(["😀", "Ａ"], 1) == ["Ａ"]
