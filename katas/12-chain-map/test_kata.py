import os
from pathlib import Path

import pytest

from dojo.loader import load_kata

ChainMap = load_kata(Path(__file__).parent).ChainMap

def test_is_hand_written():
    if os.environ.get("DOJO_REFERENCE") == "1":
        return
    source = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
    for banned in ('dict', '{}', 'defaultdict'):
        assert banned not in source, 'Write the buckets. The tests reject a dictionary.'


def test_example():
    store = ChainMap()
    store.put("a", 1)
    store.put("b", 2)
    assert store.get("a") == 1
    assert store.size() == 2
    store.put("a", 3)
    assert store.get("a") == 3
    assert store.size() == 2
    store.delete("b")
    assert store.has("b") is False
    assert store.size() == 1


def test_missing_and_empty_key():
    store = ChainMap()
    assert store.has("a") is False
    with pytest.raises(KeyError):
        store.get("a")
    with pytest.raises(KeyError):
        store.delete("a")
    assert store.size() == 0
    store.put("", 5)
    assert store.get("") == 5
    assert store.has("") is True
    store.delete("")
    assert store.has("") is False


def test_many_keys():
    store = ChainMap()
    for index in range(40):
        store.put(f"k{index}", index)
    store.put("k0", 100)
    assert store.size() == 40
    assert store.get("k0") == 100
    assert store.get("k39") == 39
    store.delete("k20")
    assert store.has("k20") is False
    assert store.size() == 39
    with pytest.raises(KeyError):
        store.get("k20")
    store.put("k20", 7)
    assert store.get("k20") == 7
    assert store.size() == 40


def test_delete_and_reinsert_zero_value():
    mapping = ChainMap()
    mapping.put("__proto__", 0)
    assert mapping.has("__proto__") == True
    mapping.delete("__proto__")
    assert mapping.has("__proto__") == False
    mapping.put("__proto__", 3)
    assert mapping.get("__proto__") == 3
    assert mapping.size() == 1
