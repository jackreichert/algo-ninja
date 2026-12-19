import os
from pathlib import Path

from dojo.loader import load_kata

DoublyList = load_kata(Path(__file__).parent).DoublyList

def test_is_hand_written():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    for banned in ('deque',):
        assert banned not in source, 'Write the nodes. The tests reject deque.'

def test_uses_the_structure():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    for needle in ('prev', 'next'):
        assert needle in source, 'Each node needs prev and next links.'


def test_example():
    nodes = DoublyList()
    nodes.append(1)
    nodes.append(2)
    nodes.prepend(0)
    assert nodes.to_list() == [0, 1, 2]
    assert nodes.to_reversed() == [2, 1, 0]
    assert nodes.delete(1) is True
    assert nodes.to_list() == [0, 2]
    assert nodes.to_reversed() == [2, 0]


def test_delete_ends_and_duplicates():
    nodes = DoublyList()
    nodes.append(1)
    nodes.append(1)
    nodes.append(2)
    assert nodes.delete(1) is True
    assert nodes.to_list() == [1, 2]
    assert nodes.to_reversed() == [2, 1]
    assert nodes.delete(1) is True
    assert nodes.to_list() == [2]
    assert nodes.to_reversed() == [2]
    assert nodes.delete(2) is True
    assert nodes.to_list() == []
    assert nodes.to_reversed() == []
    assert nodes.delete(2) is False
    nodes.prepend(3)
    nodes.append(4)
    assert nodes.to_list() == [3, 4]
    assert nodes.to_reversed() == [4, 3]
    assert nodes.delete(4) is True
    assert nodes.to_list() == [3]
    assert nodes.to_reversed() == [3]


def test_empty():
    nodes = DoublyList()
    assert nodes.to_list() == []
    assert nodes.to_reversed() == []
    assert nodes.delete(1) is False
    nodes.prepend(5)
    assert nodes.to_list() == [5]
    assert nodes.to_reversed() == [5]


def test_reuse_after_removing_last_node():
    items = DoublyList()
    items.append(1)
    assert items.delete(1) == True
    items.prepend(2)
    items.append(3)
    assert items.to_list() == [2, 3]
    assert items.to_reversed() == [3, 2]
