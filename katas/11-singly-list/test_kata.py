import os
from pathlib import Path

from dojo.loader import load_kata

SinglyList = load_kata(Path(__file__).parent).SinglyList


def test_is_hand_written():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    assert "deque" not in source, "Write the nodes. The tests reject deque."


def test_uses_the_structure():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    assert "next" in source, "Each node needs a next link."


def test_example():
    nodes = SinglyList()
    nodes.append(1)
    nodes.append(2)
    nodes.prepend(0)
    assert nodes.to_list() == [0, 1, 2]
    assert nodes.delete(1) is True
    assert nodes.to_list() == [0, 2]
    assert nodes.delete(9) is False
    assert nodes.to_list() == [0, 2]


def test_delete_ends_and_duplicates():
    nodes = SinglyList()
    nodes.append(1)
    nodes.append(1)
    nodes.append(2)
    assert nodes.delete(1) is True
    assert nodes.to_list() == [1, 2]
    assert nodes.delete(2) is True
    assert nodes.to_list() == [1]
    nodes.append(3)
    assert nodes.to_list() == [1, 3]
    assert nodes.delete(1) is True
    assert nodes.to_list() == [3]
    assert nodes.delete(3) is True
    assert nodes.to_list() == []
    assert nodes.delete(3) is False


def test_empty_and_prepend():
    nodes = SinglyList()
    assert nodes.to_list() == []
    assert nodes.delete(1) is False
    nodes.prepend(5)
    assert nodes.to_list() == [5]
    nodes.append(6)
    assert nodes.to_list() == [5, 6]


def test_append_after_deleting_the_tail():
    nodes = SinglyList()
    nodes.append(1)
    nodes.append(2)
    assert nodes.delete(2) is True
    nodes.append(3)
    assert nodes.to_list() == [1, 3]


def test_reuse_after_removing_the_only_node():
    nodes = SinglyList()
    nodes.append(1)
    assert nodes.delete(1) is True
    nodes.prepend(2)
    nodes.append(3)
    assert nodes.to_list() == [2, 3]
    assert nodes.delete(2) is True
    nodes.append(4)
    assert nodes.to_list() == [3, 4]
