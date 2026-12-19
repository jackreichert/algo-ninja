# Walkthrough: Thin schedule

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

How many blocks must be dropped so the rest neither overlap nor touch. The input may be unsorted.

### Gotchas

- Sorting by start and keeping a long block that crowds out two later blocks.
- Treating a touch as legal. This schedule uses the same touch rule as merge-blocks.
- Returning the count you keep instead of the count you drop.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Try every subset and keep the largest legal one. That is correct and exponential.

### Insight

Among the blocks that could come next, keep the one that ends first. It conflicts with everything a later-ending block would conflict with, and it finishes sooner, so the tail has at least as many choices.

### Walk

`[(1, 4), (2, 3), (4, 6)]` sorted by end is `(2, 3)`, `(1, 4)`, `(4, 6)`. Keep `(2, 3)`. `(1, 4)` starts before 3, so skip it. `(4, 6)` starts after 3, so keep it. Two kept, one dropped.

### Cost

- Time: O(n log n) for the sort, then one pass.
- Memory: O(n) for the sorted copy. The input is not changed.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def thin_schedule(blocks: list[tuple[int, int]]) -> int:
    if any(end < start for start, end in blocks):
        raise ValueError("bad block")
    ordered = sorted(blocks, key=lambda block: (block[1], block[0]))
    kept = 0
    last_end = None
    for start, end in ordered:
        # A touch counts as a conflict: start == last_end cannot both stay.
        if last_end is not None and start <= last_end:
            continue
        kept += 1
        last_end = end
    return len(blocks) - kept
```

This is the same code as `reference.py`.

## Follow-ups

- Return the blocks you keep, not the count. The same walk records them.
- Weighted blocks, and you want the maximum total weight. The earliest-end rule fails. Say what replaces it.

## Close the interview

"I sort by ending time and keep the block that ends first. Anything that starts at or before that end is a drop. The answer is how many I did not keep."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
