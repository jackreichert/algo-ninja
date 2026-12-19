# Walkthrough: Best stretch

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The contiguous subarray with the largest sum. It cannot be empty. A list of negatives still has an answer: the least negative value.

### Gotchas

- Resetting whenever the current value is negative. A negative in the middle can still belong to a larger stretch. Reset only when the stretch so far is worse than starting fresh.
- Returning 0 for an all-negative list. The stretch must be non-empty, so 0 is not available unless 0 is in the list.
- Starting `best` at 0. The same bug. Start at the first value.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Every start and end. O(n²) sums if you add carefully, worse if you rescan. Fine as a check on a tiny input.

### Insight

As you scan, keep the best stretch that ends at the current index.

That stretch is either the current value alone, or the current value glued onto the best stretch that ended at the previous index. Glue only when the previous stretch is still helping. If it is negative, start over at the current value.

Also keep the best sum seen anywhere. The answer does not have to end at the last index.

This is Kadane's scan. One pass, two numbers.

### Walk `[1, -2, 3, 4, -1]`

- End at 1. Best is 1.
- End at -2. `1 + -2` is -1, which loses to -2? No, -1 is larger than -2, so the running sum is -1. Best stays 1.
- End at 3. `-1 + 3` is 2, which loses to starting at 3. Running sum is 3. Best is 3.
- End at 4. `3 + 4` is 7. Best is 7.
- End at -1. `7 + -1` is 6. Best stays 7.

### Cost

- Time: O(n).
- Memory: O(1).

## 3. The code

Write this version on the sheet.

### Best solution

```python
def best_stretch(values: list[int]) -> int:
    if not values:
        raise ValueError("values must be non-empty")
    best = values[0]
    running = values[0]
    for value in values[1:]:
        running = max(value, running + value)
        best = max(best, running)
    return best
```

This is the same code as `reference.py`.

## Follow-ups

- Return the start and end indexes too. Remember where the current stretch began, and copy those indexes when `best` improves.
- Maximum product of a contiguous stretch. Track both the largest and the smallest running product, because a negative can flip.
- Circular list. The answer is either the ordinary best stretch, or the total sum minus the minimum stretch. Handle the all-negative list on its own.

## Close the interview

"I keep the best sum that ends here. It is this value, or this value plus a previous stretch that is still positive. I also keep the best ending I have seen. One pass, constant memory. This is Kadane's algorithm."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
