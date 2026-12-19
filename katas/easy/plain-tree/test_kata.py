import os
from pathlib import Path

import pytest

from dojo.loader import load_kata

PlainTree = load_kata(Path(__file__).parent).PlainTree


def test_is_hand_written():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    for banned in ("sorted", "list.sort", "bisect"):
        assert banned not in source, "Walk the links. The tests reject sorted, list.sort, and bisect."


def test_example():
    root = PlainTree(1)
    root.left(2).left(4)
    root.right(3)
    assert root.inorder() == [4, 2, 1, 3]
    assert root.height() == 3


def test_inorder_is_the_shape():
    root = PlainTree(2)
    root.left(5)
    root.right(1)
    assert root.inorder() == [5, 2, 1]
    assert root.height() == 2


def test_leaf_and_right_spine():
    assert PlainTree(8).inorder() == [8]
    assert PlainTree(8).height() == 1
    root = PlainTree(1)
    root.right(2).right(3)
    assert root.inorder() == [1, 2, 3]
    assert root.height() == 3


def test_taken_side_keeps_the_child():
    root = PlainTree(1)
    child = root.left(2)
    with pytest.raises(ValueError):
        root.left(9)
    right = root.right(3)
    right.right(4)
    with pytest.raises(ValueError):
        root.right(8)
    assert root.inorder() == [2, 1, 3, 4]
    assert child.inorder() == [2]
