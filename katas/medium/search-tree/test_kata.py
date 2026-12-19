import os
from pathlib import Path

from dojo.loader import load_kata

SearchTree = load_kata(Path(__file__).parent).SearchTree

def test_is_hand_written():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    for banned in ('sorted(', '.sort(', 'bisect'):
        assert banned not in source, 'Write the tree. The tests reject a sorted list.'

def test_uses_the_structure():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    for needle in ('left', 'right'):
        assert needle in source, 'Each node needs a left child and a right child.'


def test_example():
    tree = SearchTree()
    for value in (5, 3, 7, 2, 4):
        tree.insert(value)
    assert tree.contains(4) is True
    assert tree.contains(6) is False
    assert tree.inorder() == [2, 3, 4, 5, 7]
    assert tree.size() == 5
    tree.delete(3)
    assert tree.inorder() == [2, 4, 5, 7]
    assert tree.size() == 4
    assert tree.contains(3) is False


def test_delete_shapes():
    tree = SearchTree()
    for value in (8, 3, 10, 1, 6, 14, 4, 7, 13):
        tree.insert(value)
    assert tree.inorder() == [1, 3, 4, 6, 7, 8, 10, 13, 14]
    assert tree.size() == 9

    tree.delete(3)
    assert tree.inorder() == [1, 4, 6, 7, 8, 10, 13, 14]
    assert tree.size() == 8

    tree.delete(14)
    assert tree.inorder() == [1, 4, 6, 7, 8, 10, 13]
    assert tree.size() == 7

    tree.delete(1)
    assert tree.inorder() == [4, 6, 7, 8, 10, 13]
    assert tree.size() == 6

    tree.delete(8)
    assert tree.inorder() == [4, 6, 7, 10, 13]
    assert tree.size() == 5
    assert tree.contains(8) is False
    assert tree.contains(10) is True

    tree.delete(100)
    assert tree.size() == 5
    assert tree.inorder() == [4, 6, 7, 10, 13]


def test_duplicates_and_empty():
    tree = SearchTree()
    assert tree.inorder() == []
    assert tree.size() == 0
    assert tree.contains(2) is False
    tree.delete(2)
    assert tree.size() == 0
    tree.insert(2)
    tree.insert(2)
    assert tree.size() == 1
    assert tree.inorder() == [2]
    tree.delete(2)
    assert tree.size() == 0
    assert tree.inorder() == []
    assert tree.contains(2) is False


def test_deep_unbalanced_tree():
    tree = SearchTree()
    for value in range(1500):
        tree.insert(value)
    tree.delete(1499)
    assert tree.inorder() == list(range(1499))


def test_successor_retains_right_child():
    tree = SearchTree()
    tree.insert(5)
    tree.insert(2)
    tree.insert(9)
    tree.insert(7)
    tree.insert(8)
    tree.delete(5)
    assert tree.inorder() == [2, 7, 8, 9]
    assert tree.size() == 4
