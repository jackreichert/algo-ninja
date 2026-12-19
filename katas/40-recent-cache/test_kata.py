from pathlib import Path

import pytest

from dojo.loader import load_kata

RecentCache = load_kata(Path(__file__).parent).RecentCache


def test_capacity_must_be_positive():
    with pytest.raises(ValueError):
        RecentCache(0)
    with pytest.raises(ValueError):
        RecentCache(-2)


def test_example_evicts_least_recently_used():
    cache = RecentCache(2)
    cache.put("a", 1)
    cache.put("b", 2)
    assert cache.get("a") == 1
    cache.put("c", 3)
    assert cache.get("b") is None
    assert cache.get("a") == 1
    assert cache.get("c") == 3


def test_update_refreshes_and_does_not_grow():
    cache = RecentCache(2)
    cache.put("a", 1)
    cache.put("b", 2)
    cache.put("a", 3)
    cache.put("c", 4)
    assert cache.get("b") is None
    assert cache.get("a") == 3
    assert cache.get("c") == 4


def test_capacity_one_and_missing_key():
    cache = RecentCache(1)
    assert cache.get("missing") is None
    cache.put("a", 1)
    cache.put("b", 2)
    assert cache.get("a") is None
    assert cache.get("b") == 2


def test_get_on_the_oldest_key_saves_it():
    cache = RecentCache(2)
    cache.put("a", 1)
    cache.put("b", 2)
    assert cache.get("a") == 1
    cache.put("c", 3)
    assert cache.get("a") == 1
    assert cache.get("b") is None
    assert cache.get("c") == 3


def test_zero_value_refreshes_recency():
    cache = RecentCache(2)
    cache.put("a", 0)
    cache.put("b", 1)
    assert cache.get("a") == 0
    cache.put("c", 2)
    assert cache.get("b") == None
    assert cache.get("a") == 0
