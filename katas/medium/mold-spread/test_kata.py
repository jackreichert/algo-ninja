from pathlib import Path

from dojo.loader import load_kata

kata = load_kata(Path(__file__).parent)

mold_spread = kata.mold_spread


def test_examples_1():
    assert mold_spread([[2, 1], [1, 1]]) == 2


def test_examples_2():
    assert mold_spread([[2, 1, 0], [1, 0, 1]]) == -1


def test_examples_3():
    assert mold_spread([[0, 2]]) == 0


def test_examples_4():
    assert mold_spread([]) == 0


def test_already_done_and_sealed():
    original = [[2, 1]]
    assert mold_spread(original) == 1
    assert original == [[2, 1]]


def test_already_done_and_sealed_1():
    assert mold_spread([[1]]) == -1


def test_already_done_and_sealed_2():
    assert mold_spread([[2, 0], [0, 1]]) == -1


def test_bad_cell():
    import pytest
    with pytest.raises(ValueError):
        mold_spread([[2, 3]])
    with pytest.raises(ValueError):
        mold_spread([[1, 1], [1]])


def test_public_example_6():
    assert mold_spread([[2, 1]]) == 1
