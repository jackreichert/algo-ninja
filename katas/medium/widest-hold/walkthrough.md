# Walkthrough: Widest hold

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The largest shorter-wall times index gap. Negative heights are rejected. One wall holds nothing.

### Gotchas

- Using the count of walls between the ends instead of the index gap.
- Moving the taller end. That end might still form a wider hold with a wall you have not seen.
- Treating equal ends as a special case. Either end may move. This version moves the left one.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Score every pair. That is correct and quadratic.

### Insight

The shorter end is the limit. Any hold that keeps that end and uses a wall further in is no taller and no wider. Move the shorter end. The taller end stays, because a later wall might be shorter than it and still wider than what you have.

### Walk `[1, 3, 2, 5, 4]`

- Ends 1 and 4. Gap 4, hold 4. 1 is shorter, so the left end moves.
- Ends 3 and 4. Gap 3, hold 9. 3 is shorter, so the left end moves.
- Ends 2 and 4. Gap 2, hold 4. 2 is shorter, so the left end moves.
- Ends 5 and 4. Gap 1, hold 4. 4 is shorter, so the right end moves.
- The ends meet. The best is 9.

### Cost

- Time: O(n).
- Memory: O(1) extra.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def widest_hold(heights: list[int]) -> int:
    if any(height < 0 for height in heights):
        raise ValueError("negative height")
    left = 0
    right = len(heights) - 1
    best = 0
    while left < right:
        width = right - left
        # The shorter end limits the hold. Move that end. The taller end can still pair with a later wall.
        if heights[left] <= heights[right]:
            best = max(best, heights[left] * width)
            left += 1
        else:
            best = max(best, heights[right] * width)
            right -= 1
    return best
```

This is the same code as `reference.py`.

## Follow-ups

- Return the two indexes as well as the hold.
- The walls are in a circle. The distance can wrap past the last index. Say what the two-end walk loses.

## Close the interview

"The shorter end limits the hold. I move that end inward and keep the taller one, and the best product is the answer."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
