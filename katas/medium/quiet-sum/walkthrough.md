# Walkthrough: Quiet sum

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The largest sum of non-adjacent values. Skipping everything is allowed, so an empty selection sums to 0. The prompt also keeps every value non-negative, so you never want a negative.

### Gotchas

- Taking every other value from the start. `[4, 1, 4]` wants both 4s, not 4 and 1.
- Building a full table when two rolling numbers are enough. The table is a fine first version. Collapse it once the recurrence is clear.
- Allowing adjacent picks when the values are large. The recurrence is what forbids that.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Every subset that has no two neighbors. There are O(2^n) subsets. Too many.

### Insight

Walk left to right. Keep two numbers:

- `best_with_prev`: the best sum using the prefix that ends at the previous value, where that value may or may not be included.
- `best_without_prev`: the best sum of the prefix before that.

For the new value, the best sum is the larger of:

- leave it out, which keeps `best_with_prev`
- take it, which adds it to `best_without_prev` so the previous value stays out

Then slide the window forward.

### Walk `[2, 7, 9, 3, 1]`

- 2: best is 2.
- 7: max(2, 0 + 7) is 7.
- 9: max(7, 2 + 9) is 11.
- 3: max(11, 7 + 3) is 11.
- 1: max(11, 11 + 1) is 12.

`2 + 9 + 1`.

### Cost

- Time: O(n).
- Memory: O(1) beyond the input.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def quiet_sum(values: list[int]) -> int:
    if any(value < 0 for value in values):
        raise ValueError("values must be non-negative")
    best_without_prev = 0
    best_with_prev = 0
    for value in values:
        best_without_prev, best_with_prev = (
            best_with_prev,
            max(best_with_prev, best_without_prev + value),
        )
    return best_with_prev
```

This is the same code as `reference.py`.

The tuple assignment matters. Both new values must be computed from the old pair. Updating one variable before you read it for the other drops a prefix.

## Follow-ups

- Values may be negative. Skip any negative. The same recurrence works if "take it" is allowed to lose, because `max` will refuse a loss when leaving it out is better. This prompt rejects negatives so the statement stays small.
- Also return one subset that achieves the sum. Store the choice at each index and walk back.
- A circle, where the first and last are neighbors. Solve the row twice: once without the first value, once without the last. Take the larger.

## Close the interview

"At each score I either take it plus the best sum that excluded the previous score, or I leave it and keep the best sum so far. Two rolling numbers hold that. The scan is linear."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
