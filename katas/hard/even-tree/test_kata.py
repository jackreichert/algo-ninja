from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

EvenTree = kata.EvenTree


def _fill(values):
    tree = EvenTree()
    for value in values:
        tree.insert(value)
    return tree


def test_is_hand_written():
    import os
    from pathlib import Path

    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    for banned in ("sorted(", ".sort(", "bisect"):
        assert banned not in source, "Write the tree. The tests reject a sorted list."


def test_uses_the_structure():
    import os
    from pathlib import Path

    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    for needle in ("left", "right"):
        assert needle in source, "Each node needs a left child and a right child."


def test_four_shapes():
    assert _fill((1, 2, 3)).height() == 2
    assert _fill((1, 2, 3)).inorder() == [1, 2, 3]
    assert _fill((3, 2, 1)).height() == 2
    assert _fill((3, 1, 2)).height() == 2
    assert _fill((3, 1, 2)).inorder() == [1, 2, 3]
    assert _fill((1, 3, 2)).height() == 2
    assert _fill((1, 3, 2)).contains(2) is True
    assert _fill((1, 3, 2)).contains(4) is False


def test_seven_and_duplicates():
    tree = _fill(range(1, 8))
    assert tree.inorder() == [1, 2, 3, 4, 5, 6, 7]
    assert tree.height() == 3
    tree.insert(4)
    assert tree.inorder() == [1, 2, 3, 4, 5, 6, 7]
    assert tree.height() == 3


def test_empty_and_longer():
    tree = EvenTree()
    assert tree.height() == 0
    assert tree.inorder() == []
    assert tree.contains(1) is False
    tree = _fill(range(1, 32))
    assert tree.inorder() == list(range(1, 32))
    assert tree.height() <= 6
