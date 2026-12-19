# Walkthrough: Bucket sort

Open this when you have a solution, or when you want the lesson.

![Bucket sort](sort.gif)

The input is 8, 1, 4, 9, 2, and there are five buckets. A value lands in bucket `value * 5 // 10`. The green row is the buckets joined in order.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Scatter non-negative integers into buckets by size, sort each bucket, and concatenate the buckets.

### Gotchas

- An index formula that can return n. `value * n // (peak + 1)` stays below n for a non-negative value up to the peak.
- Sorting a bucket with an unstable pass and then claiming the whole sort is stable.
- Forgetting the all-zero list. The peak is 0, and every value belongs in the answer as zero.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Drop every value into one list and insertion-sort that list. That is correct and it ignores the scatter.

### Insight

Map a value into `value * n // (peak + 1)`. That index is in range. Insertion-sort each bucket, then append the buckets from left to right.

### Walk `[8, 1, 4, 9, 2]`

n is 5 and the peak is 9. The divisor is 10. Indexes are 4, 0, 2, 4, and 1.

The buckets hold `[1]`, `[2]`, `[4]`, nothing, and `[8, 9]`. Concatenating them yields `[1, 2, 4, 8, 9]`.

Equal values share a bucket. Insertion sort does not reorder them.

### Cost

- Time: O(n) scatter, plus the cost of sorting the buckets. Evenly spread integers are close to linear. One crowded bucket falls back to insertion sort's O(n^2).
- Memory: O(n) for the buckets and the copy inside each insertion.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def bucket_sort(values: list[int]) -> list[int]:
    if any(value < 0 for value in values):
        raise ValueError("values must be non-negative")
    if not values:
        return []
    peak = max(values)
    if peak == 0:
        return [0] * len(values)
    buckets: list[list[int]] = [[] for _ in range(len(values))]
    # peak + 1 keeps the last value inside the bucket list.
    span = peak + 1
    for value in values:
        index = value * len(values) // span
        buckets[index].append(value)
    ordered: list[int] = []
    for bucket in buckets:
        ordered.extend(_insertion(bucket))
    return ordered


def _insertion(values: list[int]) -> list[int]:
    ordered = list(values)
    for index in range(1, len(ordered)):
        current = ordered[index]
        hole = index - 1
        # A strict greater-than keeps equals in the order they entered the bucket.
        while hole >= 0 and ordered[hole] > current:
            ordered[hole + 1] = ordered[hole]
            hole -= 1
        ordered[hole + 1] = current
    return ordered
```

This is the same code as `reference.py`.

## Follow-ups

- Counting sort is the special case where each integer has its own bucket.
- A uniform spread of real numbers in a fixed range uses the same scatter.
- If one bucket holds almost everything, switch that bucket to merge sort or heap sort.

## Close the interview

"I map each non-negative value into a bucket with value times n divided by one past the peak. I insertion-sort each bucket and concatenate them from small to large."

`interview.md` is this solution as speech. Say it while you write the sheet.

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
