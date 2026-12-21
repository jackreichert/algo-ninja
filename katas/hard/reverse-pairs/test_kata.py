from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
reverse_pairs = _kata.reverse_pairs

def test_examples():
    assert reverse_pairs([1, 3, 2, 3, 1]) == 2
    assert reverse_pairs([2, 4, 3, 5, 1]) == 3
    assert reverse_pairs([]) == 0

def test_exact_double_does_not_count():
    values = [4, 2]
    assert reverse_pairs(values) == 0
    assert values == [4, 2]
    assert reverse_pairs([5, 2]) == 1
    assert reverse_pairs([-5, -3]) == 1
    assert reverse_pairs([2147483647, -2147483648]) == 1
