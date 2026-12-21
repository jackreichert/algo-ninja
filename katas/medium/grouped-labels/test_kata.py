from pathlib import Path

from dojo.loader import load_kata

grouped_labels = load_kata(Path(__file__).parent).grouped_labels


def test_examples_1():
    assert grouped_labels(["eat", "tea", "tan", "ate", "nat", "bat"]) == [
        ["eat", "tea", "ate"],
        ["tan", "nat"],
        ["bat"],
    ]


def test_examples_2():
    assert grouped_labels(["", ""]) == [["", ""]]


def test_examples_3():
    assert grouped_labels([]) == []


def test_order_case_and_duplicates_1():
    assert grouped_labels(["bat", "tab", "act"]) == [["bat", "tab"], ["act"]]


def test_order_case_and_duplicates_2():
    assert grouped_labels(["Ab", "bA", "ab"]) == [["Ab", "bA"], ["ab"]]


def test_order_case_and_duplicates_3():
    assert grouped_labels(["aa", "aa"]) == [["aa", "aa"]]


def test_order_case_and_duplicates_4():
    assert grouped_labels(["a"]) == [["a"]]


def test_empty_labels_and_repeated_letters():
    assert grouped_labels(["", "aba", "ab", "", "baa"]) == [["", ""], ["aba", "baa"], ["ab"]]
