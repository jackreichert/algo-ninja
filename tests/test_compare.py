"""Submit pairs a worksheet with the reference without opening the lesson."""

from __future__ import annotations

import subprocess
from pathlib import Path

import pytest

from dojo.catalog import ROOT
from dojo.cli import _child_env, main
from dojo.loader import load_kata


def _write_kata(directory: Path, solution: str, reference: str, name: str = "01-sample") -> Path:
    kata = directory / name
    kata.mkdir()
    (kata / "solution.py").write_text(solution, encoding="utf-8")
    (kata / "reference.py").write_text(reference, encoding="utf-8")
    return kata


def test_submit_returns_the_sheet_and_keeps_a_shared_argument(tmp_path, monkeypatch):
    monkeypatch.setenv("DOJO_SUBMIT", "1")
    monkeypatch.delenv("DOJO_REFERENCE", raising=False)
    source = """
class Relay:
    def __init__(self, value, nxt=None):
        self.value = value
        self.next = nxt

def keep(values):
    return values

def same_node(left, right):
    return left is right

def grow(values):
    size = len(values)
    values.append(9)
    return size
"""
    kata = _write_kata(tmp_path, source, source)
    paired = load_kata(kata)
    sample = [1, 2]
    assert paired.keep(sample) is sample
    node = paired.Relay(1)
    assert paired.same_node(node, node) is True
    assert paired.grow(sample) == 2
    assert sample == [1, 2, 9]


def test_submit_reports_a_disagreement(tmp_path, monkeypatch):
    monkeypatch.setenv("DOJO_SUBMIT", "1")
    monkeypatch.delenv("DOJO_REFERENCE", raising=False)
    kata = _write_kata(
        tmp_path,
        "def pick():\n    return 1\n",
        "def pick():\n    return 2\n",
    )
    with pytest.raises(AssertionError, match=r"pick disagrees with the reference: 1 vs 2"):
        load_kata(kata).pick()


def test_submit_rejects_true_versus_one(tmp_path, monkeypatch):
    monkeypatch.setenv("DOJO_SUBMIT", "1")
    monkeypatch.delenv("DOJO_REFERENCE", raising=False)
    kata = _write_kata(
        tmp_path,
        "def flag():\n    return True\n",
        "def flag():\n    return 1\n",
    )
    with pytest.raises(AssertionError, match="flag disagrees with the reference"):
        load_kata(kata).flag()


def test_submit_reraises_the_sheet_when_both_raise_the_same_type(tmp_path, monkeypatch):
    monkeypatch.setenv("DOJO_SUBMIT", "1")
    monkeypatch.delenv("DOJO_REFERENCE", raising=False)
    kata = _write_kata(
        tmp_path,
        "def boom(value):\n    raise ValueError('sheet')\n",
        "def boom(value):\n    raise ValueError('book')\n",
    )
    with pytest.raises(ValueError, match="sheet"):
        load_kata(kata).boom(1)


def test_submit_reports_when_the_two_sides_do_not_both_return(tmp_path, monkeypatch):
    monkeypatch.setenv("DOJO_SUBMIT", "1")
    monkeypatch.delenv("DOJO_REFERENCE", raising=False)
    different = _write_kata(
        tmp_path,
        "def boom(value):\n    raise ValueError('sheet')\n",
        "def boom(value):\n    raise TypeError('book')\n",
        name="02-types",
    )
    with pytest.raises(AssertionError, match="boom disagrees with the reference"):
        load_kata(different).boom(1)
    only_sheet = _write_kata(
        tmp_path,
        "def boom(value):\n    raise ValueError('sheet')\n",
        "def boom(value):\n    return value\n",
        name="03-sheet",
    )
    with pytest.raises(AssertionError, match="raised ValueError"):
        load_kata(only_sheet).boom(1)


def test_chained_service_calls_follow_the_returned_child(tmp_path, monkeypatch):
    monkeypatch.setenv("DOJO_SUBMIT", "1")
    monkeypatch.delenv("DOJO_REFERENCE", raising=False)
    source = """
class Node:
    def __init__(self, value):
        self._value = value
        self._left = None

    def left(self, value):
        if self._left is not None:
            raise ValueError("taken")
        child = Node(value)
        self._left = child
        return child

    def values(self):
        found = []
        if self._left is not None:
            found.extend(self._left.values())
        found.append(self._value)
        return found

    def again(self):
        return self
"""
    kata = _write_kata(tmp_path, source, source)
    root = load_kata(kata).Node(1)
    assert root.again() is root
    root.left(2).left(4)
    assert root.values() == [4, 2, 1]


def test_service_methods_follow_both_instances(tmp_path, monkeypatch):
    monkeypatch.setenv("DOJO_SUBMIT", "1")
    monkeypatch.delenv("DOJO_REFERENCE", raising=False)
    solution = """
class Box:
    def __init__(self):
        self._n = 0

    def add(self, value):
        self._n += value

    def total(self):
        return self._n
"""
    reference = solution.replace("return self._n", "return self._n + 1", 1)
    kata = _write_kata(tmp_path, solution, reference)
    box = load_kata(kata).Box()
    box.add(2)
    with pytest.raises(AssertionError, match=r"Box.total disagrees with the reference: 2 vs 3"):
        box.total()


def test_data_class_and_relay_identity_stay_on_the_sheet(tmp_path, monkeypatch):
    monkeypatch.setenv("DOJO_SUBMIT", "1")
    monkeypatch.delenv("DOJO_REFERENCE", raising=False)
    solution = """
class Relay:
    def __init__(self, value, nxt=None):
        self.value = value
        self.next = nxt

def unlink(head):
    nxt = head.next
    head.next = None
    return nxt

def loop():
    node = Relay(1)
    node.next = node
    return node

def chain():
    head = None
    for value in range(2000):
        head = Relay(value, head)
    return head

Relay.kind = "sheet"
"""
    reference = solution.replace('Relay.kind = "sheet"', 'Relay.kind = "reference"')
    kata = _write_kata(tmp_path, solution, reference)
    paired = load_kata(kata)
    assert paired.Relay.kind == "sheet"
    made = paired.Relay(4)
    assert made.value == 4
    head = paired.Relay(1, paired.Relay(2))
    second = head.next
    assert paired.unlink(head) is second
    assert head.next is None
    looped = paired.loop()
    assert looped.next is looped
    assert paired.chain().value == 1999


def test_submit_leaves_an_iterator_for_the_test(tmp_path, monkeypatch):
    monkeypatch.setenv("DOJO_SUBMIT", "1")
    monkeypatch.delenv("DOJO_REFERENCE", raising=False)
    source = "def stream():\n    return iter([1, 2, 3])\n"
    kata = _write_kata(tmp_path, source, source)
    assert list(load_kata(kata).stream()) == [1, 2, 3]


def test_submit_accepts_a_set_in_either_order(tmp_path, monkeypatch):
    monkeypatch.setenv("DOJO_SUBMIT", "1")
    monkeypatch.delenv("DOJO_REFERENCE", raising=False)
    source = "def ends():\n    return {(1, 2), (3, 4)}\n"
    kata = _write_kata(tmp_path, source, source)
    assert load_kata(kata).ends() == {(1, 2), (3, 4)}


def test_reference_mode_ignores_submit_and_plain_load_does_not_compare(tmp_path, monkeypatch):
    solution = "def pick():\n    return 1\n"
    reference = "def pick():\n    return 2\n"
    kata = _write_kata(tmp_path, solution, reference)
    monkeypatch.setenv("DOJO_REFERENCE", "1")
    monkeypatch.setenv("DOJO_SUBMIT", "1")
    assert load_kata(kata).pick() == 2
    monkeypatch.delenv("DOJO_REFERENCE")
    monkeypatch.delenv("DOJO_SUBMIT")
    assert load_kata(kata).pick() == 1


def test_child_env_keeps_submit_and_reference_apart(monkeypatch):
    monkeypatch.setenv("DOJO_SUBMIT", "1")
    monkeypatch.setenv("DOJO_REFERENCE", "1")
    plain = _child_env(reference=False, submit=False)
    assert "DOJO_SUBMIT" not in plain
    assert "DOJO_REFERENCE" not in plain
    submit = _child_env(reference=False, submit=True)
    assert submit["DOJO_SUBMIT"] == "1"
    assert "DOJO_REFERENCE" not in submit
    reference = _child_env(reference=True, submit=True)
    assert reference["DOJO_REFERENCE"] == "1"
    assert "DOJO_SUBMIT" not in reference


def test_submit_help_names_the_reference_compare(capsys):
    with pytest.raises(SystemExit) as caught:
        main(["submit", "--help"])
    assert caught.value.code == 0
    captured = capsys.readouterr()
    assert "compare each call with the reference" in captured.out
    assert "--lang" in captured.out


def test_javascript_compare_helper():
    completed = subprocess.run(
        ["node", "--test", "tests/compare.test.js"],
        cwd=ROOT,
        check=False,
        capture_output=True,
        text=True,
    )
    assert completed.returncode == 0, completed.stdout + completed.stderr
