from pathlib import Path

import pytest

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
StaleCache = _kata.StaleCache

def test_frequency_tie():
    cache = StaleCache(2)
    cache.put("a", 1)
    cache.put("b", 2)
    assert cache.get("a") == 1
    cache.put("c", 3)
    assert cache.get("b") is None
    assert cache.get("c") == 3
    cache.put("d", 4)
    assert cache.get("a") is None
    assert cache.get("c") == 3
    assert cache.get("d") == 4

def test_update_does_not_evict():
    with pytest.raises(ValueError):
        StaleCache(0)
    cache = StaleCache(2)
    cache.put("a", 1)
    cache.put("b", 2)
    cache.put("a", 9)
    assert cache.get("a") == 9
    assert cache.get("b") == 2
    cache.put("a", 0)
    assert cache.get("a") == 0
