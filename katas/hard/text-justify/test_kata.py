from pathlib import Path

from dojo.loader import load_kata

_kata = load_kata(Path(__file__).parent)
text_justify = _kata.text_justify

def test_examples():
    first = text_justify(["This", "is", "an", "example", "of", "text", "justification."], 16)
    assert first == ["This    is    an", "example  of text", "justification.  "]
    assert [len(line) for line in first] == [16, 16, 16]
    second = text_justify(["Science", "is", "what", "we", "understand", "well", "enough", "to", "explain", "to", "a", "computer.", "Art", "is", "everything", "else", "we", "do"], 20)
    assert second == ["Science  is  what we", "understand      well", "enough to explain to", "a  computer.  Art is", "everything  else  we", "do                  "]
    assert [len(line) for line in second] == [20, 20, 20, 20, 20, 20]

def test_one_word_pads_the_end():
    words = ["hello"]
    assert text_justify(words, 10) == ["hello     "]
    assert words == ["hello"]
    assert len(text_justify(["hello"], 10)[0]) == 10

def test_last_line_stays_left_aligned():
    words = ["hello", "world"]
    assert text_justify(words, 16) == ["hello world     "]
    assert words == ["hello", "world"]
    lines = text_justify(["What", "must", "be", "acknowledgment", "shall", "be"], 16)
    assert lines == ["What   must   be", "acknowledgment  ", "shall be        "]
    assert [len(line) for line in lines] == [16, 16, 16]


def test_public_example_1():
    assert text_justify(['This', 'is', 'an', 'example', 'of', 'text', 'justification.'], 16) == ['This    is    an', 'example  of text', 'justification.  ']


def test_public_example_2():
    assert text_justify(['Science', 'is', 'what', 'we', 'understand', 'well', 'enough', 'to', 'explain', 'to', 'a', 'computer.', 'Art', 'is', 'everything', 'else', 'we', 'do'], 20) == ['Science  is  what we', 'understand      well', 'enough to explain to', 'a  computer.  Art is', 'everything  else  we', 'do                  ']
