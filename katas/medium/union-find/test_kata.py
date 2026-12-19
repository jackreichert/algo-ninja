import os
from pathlib import Path

import pytest

from dojo.loader import load_kata

UnionFind = load_kata(Path(__file__).parent).UnionFind

def test_uses_the_structure():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    for needle in ('parent',):
        assert needle in source, 'Store a parent for each item.'


def test_example():
    groups = UnionFind(5)
    assert groups.count() == 5
    assert groups.connected(0, 1) is False
    groups.union(0, 1)
    groups.union(1, 2)
    assert groups.connected(0, 2) is True
    assert groups.find(0) == groups.find(2)
    assert groups.count() == 3
    groups.union(3, 4)
    assert groups.count() == 2
    assert groups.connected(0, 3) is False


def test_merges_down_to_one_group():
    groups = UnionFind(6)
    groups.union(0, 1)
    groups.union(2, 3)
    groups.union(1, 2)
    assert groups.count() == 3
    assert groups.connected(0, 3) is True
    assert groups.connected(0, 4) is False
    groups.union(4, 5)
    assert groups.count() == 2
    groups.union(3, 4)
    assert groups.count() == 1
    assert groups.connected(0, 5) is True
    assert groups.find(0) == groups.find(5)
    groups.union(0, 5)
    assert groups.count() == 1


def test_bounds():
    assert UnionFind(0).count() == 0
    with pytest.raises(ValueError):
        UnionFind(-1)
    groups = UnionFind(3)
    with pytest.raises(ValueError):
        groups.find(-1)
    with pytest.raises(ValueError):
        groups.find(3)
    with pytest.raises(ValueError):
        groups.union(0, 3)
    with pytest.raises(ValueError):
        groups.connected(1, -1)
    assert groups.count() == 3
    assert groups.connected(0, 1) is False
    groups.union(1, 1)
    assert groups.count() == 3


def test_redundant_unions_preserve_count():
    groups = UnionFind(4)
    groups.union(0, 1)
    groups.union(2, 3)
    groups.union(1, 3)
    groups.union(3, 0)
    groups.union(2, 2)
    assert groups.count() == 1
    assert groups.connected(0, 2) == True
