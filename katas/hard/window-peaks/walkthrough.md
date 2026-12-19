# Walkthrough: Window peaks

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The max of every contiguous window of length k, from the left. k must be between 1 and the length.

### Gotchas

- Storing values instead of indexes. You cannot tell when a value has slid out of the window.
- Keeping an older equal value. It dies at least as soon as the new one, and the new one is the one still inside.
- Popping the front with `shift`. That visit is not one step. Keep a head index so each index leaves the window once.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Scan each window for its max. That is correct and costs O(nk).

### Insight

A deque of indexes in decreasing value. The front is the current max. A new value pops every back index it dominates, because that older index leaves the window no later and is no larger. The front leaves when its index falls behind the window.

### Walk

`[2, 1, 4, 3]` with `k` 2. Window `[2, 1]` max 2. Then `[1, 4]`: 4 dominates 1, max 4. Then `[4, 3]`: 3 does not dominate 4, max 4.

### Cost

- Time: O(n). Each index is pushed and popped at most once.
- Memory: O(k) for the deque.

## 3. The code

Write this version on the sheet.

### Best solution

```python
from collections import deque


def window_peaks(values: list[int], k: int) -> list[int]:
    if k < 1 or k > len(values):
        raise ValueError("bad window")
    indexes: deque[int] = deque()
    peaks: list[int] = []
    for index, value in enumerate(values):
        if indexes and indexes[0] <= index - k:
            indexes.popleft()
        while indexes and values[indexes[-1]] <= value:
            # Drop an older index that cannot be the max. A later equal value outlives it.
            indexes.pop()
        indexes.append(index)
        if index >= k - 1:
            peaks.append(values[indexes[0]])
    return peaks
```

This is the same code as `reference.py`.

## Follow-ups

- Also return the min of each window. One deque in the other direction, or one pass with two deques.
- The window length changes. A heap of indexes, ignoring those that have expired, handles a window that is not a fixed k.

## Close the interview

"The front of a decreasing deque is the max. I drop the front when it slides out, and I drop the back when the new value is at least as large."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
