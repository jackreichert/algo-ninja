# Walkthrough: Splice block

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Insert one block into a sorted, gap-separated list. Touching merges. The input list is not changed.

### Gotchas

- Treating a touch as a gap. End `t` and start `t` are one stretch, same as merge-blocks.
- Forgetting blocks that sit entirely before the new one, or entirely after it.
- Writing back into the input list.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Append the new block and run the full merge. That is correct and repeats work the sorted input already did.

### Insight

Skip blocks that end before the new start. Fold every following block that starts at or before the growing end. One new tuple replaces that run. The tail is copied.

### Walk

`[(1, 4), (8, 10)]` and `(3, 9)`. `(1, 4)` starts before 9 and does not end before 3, so it folds in. Start becomes 1, end becomes 9. `(8, 10)` starts at 8, which is still `<= 9`, so end becomes 10. One block, `(1, 10)`.

### Cost

- Time: O(n).
- Memory: O(n) for the returned list.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def splice_block(blocks: list[tuple[int, int]], block: tuple[int, int]) -> list[tuple[int, int]]:
    start, end = block
    if end < start or any(right < left for left, right in blocks):
        raise ValueError("bad block")
    merged: list[tuple[int, int]] = []
    index = 0
    while index < len(blocks) and blocks[index][1] < start:
        merged.append(blocks[index])
        index += 1
    while index < len(blocks) and blocks[index][0] <= end:
        # A touch (start == previous end) is the same stretch, so fold it in.
        start = min(start, blocks[index][0])
        end = max(end, blocks[index][1])
        index += 1
    merged.append((start, end))
    merged.extend(blocks[index:])
    return merged
```

This is the same code as `reference.py`.

## Follow-ups

- The list is unsorted. Sort by start, then this walk.
- Insert many blocks. Sorting the additions and merging two sorted lists beats inserting one at a time.

## Close the interview

"I copy the blocks that end before the new start, fold every block that touches the growing range, and copy the tail."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
