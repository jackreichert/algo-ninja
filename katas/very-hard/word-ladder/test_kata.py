from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
word_ladder = _kata.word_ladder

def test_examples():
    words = ["hot", "dot", "dog", "lot", "log"]
    assert word_ladder("hit", "cog", words) == 0
    assert words == ["hot", "dot", "dog", "lot", "log"]


def test_examples_1():
    assert word_ladder("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]) == 5


def test_examples_2():
    assert word_ladder("a", "c", ["c"]) == 2

def test_edges_1():
    assert word_ladder("hit", "hit", ["hit"]) == 1


def test_edges_2():
    assert word_ladder("hit", "hit", []) == 0


def test_edges_3():
    assert word_ladder("a", "b", ["c"]) == 0


def test_edges_4():
    assert word_ladder("talk", "tall", ["tall"]) == 2


def test_public_example_2():
    assert word_ladder('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log']) == 0
