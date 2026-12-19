# Walkthrough: First unique

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The earliest character whose total count is one. Case matters. Empty input has no such character.

### Gotchas

- Returning the first character you have not seen yet, before you know whether it repeats later. `"aabbc"` would return `a` and then discover the second `a`.
- Treating uppercase and lowercase as one character.
- Returning the index when the contract wants the character. Mention the index as a one-line variant.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

For each index, count how many times that character appears in the whole string. O(n²). A map makes the count O(1) after one pass.

### Insight

Pass 1: count every character.

Pass 2: walk the string from the left. Return the first character whose count is 1.

The second walk is what "first" means. Iterating the counter's keys can follow insertion order in Python, which happens to match first appearance, but the string walk states the requirement directly. Use it.

### Walk `"abacab"`

Counts: `a` 3, `b` 2, `c` 1.

Scan: `a` repeats, `b` repeats, `a` repeats, `c` is 1. Return `c`.

### Cost

- Time: O(n).
- Memory: O(k) for the counts.

## 3. The code

Write this version on the sheet.

### Best solution

```python
from collections import Counter


def first_unique(text: str) -> str | None:
    counts = Counter(text)
    for char in text:
        if counts[char] == 1:
            return char
    return None
```

This is the same code as `reference.py`.

## Follow-ups

- A stream of characters, and you must answer "first unique so far" after each one. Keep counts, and a queue of candidates in arrival order. Pop the front while its count is no longer 1.
- The first unique word in a paragraph. Same two passes after you split. Agree on case and punctuation first.
- The first unique in a window of the last `k` characters. Counts plus a queue, and you decrement as characters leave the window.

## Close the interview

"I count in one pass. I walk the string again and return the first character whose count is one. The second walk is what makes it the earliest index."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
