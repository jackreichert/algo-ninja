from pathlib import Path

from dojo.loader import load_kata

PrefixTree = load_kata(Path(__file__).parent).PrefixTree


def test_prefix_is_not_a_word_until_inserted():
    tree = PrefixTree()
    assert tree.starts_with("") is True
    assert tree.contains("") is False
    assert tree.contains("app") is False
    assert tree.starts_with("app") is False
    tree.insert("apple")
    assert tree.contains("apple") is True
    assert tree.contains("app") is False
    assert tree.starts_with("app") is True
    assert tree.starts_with("apple") is True
    assert tree.starts_with("b") is False
    tree.insert("app")
    assert tree.contains("app") is True
    assert tree.contains("apple") is True


def test_empty_word():
    tree = PrefixTree()
    tree.insert("")
    assert tree.contains("") is True
    assert tree.starts_with("") is True
    assert tree.contains("a") is False


def test_insert_prefix_after_longer_word():
    tree = PrefixTree()
    tree.insert("cart")
    tree.insert("car")
    tree.insert("car")
    assert tree.contains("cart") == True
    assert tree.contains("car") == True
    assert tree.starts_with("ca") == True
    assert tree.contains("ca") == False
