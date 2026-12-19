# Walkthrough: Plain search

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The index of a target in a sorted list of distinct integers, or `-1`.

### Gotchas

- An infinite loop from `hi = mid` on a window that no longer contains the target.
- Searching a list that is not sorted. Say the precondition out loud.
- Integer overflow on `(lo + hi)` in a fixed-width language. Use `lo + (hi - lo) // 2`. Python integers do not overflow. Mention it anyway if the interviewer is listening for it.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Scan from the left. O(n). Correct, and it ignores the sort.

### Insight

Keep an inclusive window `[lo, hi]`. Look at the middle.

- Equal: return that index.
- The middle is smaller than the target: the target can only be to the right. Set `lo` to `mid + 1`.
- The middle is larger: set `hi` to `mid - 1`.

Stop when `lo > hi`. The target is absent.

`mid + 1` and `mid - 1` matter. If you set `hi = mid` when the middle is not the target, a two-element window can stop moving.

### Walk `[1, 3, 5, 7, 9]`, target 7

- Window 0..4, mid is 5. 5 is smaller. Window 3..4.
- Mid is 7. Return 3.

Target 2:

- Mid 5 is larger. Window 0..1, values 1 and 3.
- Mid is 1, which is smaller. Window is 3 alone.
- 3 is larger. Window is empty. Return -1.

### Cost

- Time: O(log n). The window halves.
- Memory: O(1).

## 3. The code

Write this version on the sheet.

### Best solution

```python
def plain_search(values: list[int], target: int) -> int:
    lo = 0
    hi = len(values) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if values[mid] == target:
            return mid
        if values[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
```

This is the same code as `reference.py`.

## Follow-ups

- The list may contain duplicates, and you want the first index. When you find the target, keep searching left.
- The list is rotated. That is kata 30. One half is still sorted.
- Search the boundary where a predicate flips from false to true. Same window. This is how you binary-search an answer instead of a stored value.

## Close the interview

"Inclusive window, middle value, discard the half that cannot hold the target. I move the bound past the middle so the window shrinks. Empty window means absent."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
