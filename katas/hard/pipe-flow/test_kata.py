from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

pipe_flow = kata.pipe_flow


def test_examples_1():
    assert pipe_flow(4, [[0, 1, 5], [0, 2, 3], [1, 3, 4], [2, 3, 2]], 0, 3) == 6


def test_examples_2():
    assert pipe_flow(2, [[0, 1, 2]], 0, 1) == 2


def test_examples_3():
    assert pipe_flow(3, [], 1, 1) == 0


def test_give_back_and_parallel():
    pipes = [[0, 1, 2], [0, 4, 3], [1, 2, 4], [1, 3, 3], [2, 5, 2], [3, 5, 4], [4, 2, 5]]
    assert pipe_flow(6, pipes, 0, 5) == 4
    assert pipes[0] == [0, 1, 2]


def test_give_back_and_parallel_1():
    assert pipe_flow(2, [[0, 1, 2], [0, 1, 3]], 0, 1) == 5


def test_give_back_and_parallel_2():
    assert pipe_flow(2, [], 0, 1) == 0


def test_bad_pipes():
    import pytest

    with pytest.raises(ValueError):
        pipe_flow(2, [[0, 1, -1]], 0, 1)
    with pytest.raises(ValueError):
        pipe_flow(0, [], 0, 0)


def test_public_example_6():
    assert pipe_flow(6, [[0, 1, 2], [0, 4, 3], [1, 2, 4], [1, 3, 3], [2, 5, 2], [3, 5, 4], [4, 2, 5]], 0, 5) == 4
