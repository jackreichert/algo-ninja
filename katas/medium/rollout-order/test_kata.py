from pathlib import Path

from dojo.loader import load_kata

rollout_order = load_kata(Path(__file__).parent).rollout_order


def test_examples_1():
    assert rollout_order(["web", "api", "db"], [("db", "api"), ("db", "web")]) == ["db", "api", "web"]


def test_examples_2():
    assert rollout_order(["b", "a"], []) == ["a", "b"]


def test_examples_3():
    assert rollout_order(["a", "b"], [("a", "b"), ("b", "a")]) is None


def test_examples_4():
    assert rollout_order(["a"], [("a", "a")]) is None


def test_examples_5():
    assert rollout_order([], []) == []


def test_tie_break_and_duplicate_edges_1():
    assert rollout_order(["c", "b", "a"], [("a", "c")]) == ["a", "b", "c"]


def test_tie_break_and_duplicate_edges_2():
    assert rollout_order(["a", "b"], [("a", "b"), ("a", "b")]) == ["a", "b"]


def test_tie_break_and_duplicate_edges_3():
    assert rollout_order(["a", "b", "c"], [("a", "b"), ("b", "c")]) == ["a", "b", "c"]


def test_rejects_bad_graphs_1():
    assert rollout_order(["a", "a"], []) is None


def test_rejects_bad_graphs_2():
    assert rollout_order(["a"], [("a", "b")]) is None


def test_rejects_bad_graphs_3():
    assert rollout_order(["a", "b", "c"], [("a", "b"), ("b", "c"), ("c", "a")]) is None


def test_rejects_bad_graphs_4():
    assert rollout_order(["a", "b"], [("b", "missing")]) is None


def test_independent_chain():
    assert rollout_order(["d", "c", "b", "a"], [("a", "c"), ("b", "d")]) == ["a", "b", "c", "d"]


def test_cycle_with_a_blocked_successor():
    assert rollout_order(["a", "b", "c", "d"], [("a", "b"), ("b", "a"), ("b", "c")]) is None


def test_newly_ready_name_outranks_waiting_name():
    assert rollout_order(["z", "b", "a"], [("b", "a")]) == ["b", "a", "z"]


def test_unicode_name_order():
    assert rollout_order(["😀", "Ａ"], []) == ["Ａ", "😀"]
