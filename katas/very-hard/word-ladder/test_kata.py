from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
word_ladder = _kata.word_ladder

def test_examples():
    assert word_ladder("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]) == 5
    words = ["hot", "dot", "dog", "lot", "log"]
    assert word_ladder("hit", "cog", words) == 0
    assert words == ["hot", "dot", "dog", "lot", "log"]
    assert word_ladder("a", "c", ["c"]) == 2

def test_edges():
    assert word_ladder("hit", "hit", ["hit"]) == 1
    assert word_ladder("hit", "hit", []) == 0
    assert word_ladder("a", "b", ["c"]) == 0
    assert word_ladder("talk", "tall", ["tall"]) == 2
