from pathlib import Path

from dojo.loader import load_kata

grouped_labels = load_kata(Path(__file__).parent).grouped_labels


def test_examples():
    assert grouped_labels(["eat", "tea", "tan", "ate", "nat", "bat"]) == [
        ["eat", "tea", "ate"],
        ["tan", "nat"],
        ["bat"],
    ]
    assert grouped_labels(["", ""]) == [["", ""]]
    assert grouped_labels([]) == []


def test_order_case_and_duplicates():
    assert grouped_labels(["bat", "tab", "act"]) == [["bat", "tab"], ["act"]]
    assert grouped_labels(["Ab", "bA", "ab"]) == [["Ab", "bA"], ["ab"]]
    assert grouped_labels(["aa", "aa"]) == [["aa", "aa"]]
    assert grouped_labels(["a"]) == [["a"]]


def test_empty_labels_and_repeated_letters():
    assert grouped_labels(["", "aba", "ab", "", "baa"]) == [["", ""], ["aba", "baa"], ["ab"]]
