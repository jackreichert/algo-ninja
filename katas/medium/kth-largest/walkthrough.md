# Walkthrough: Kth largest

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The value that sits in position k when the list is ranked from large to small. Duplicates take their own ranks.

### Gotchas

- Sorting the caller's list. The prompt says not to change `values`.
- Using a max-heap and forgetting to stop at k. You then store every value.
- Throwing away the new value when it is large. You throw away the smallest of the current top k.
- `k` is 1-indexed. `k == 1` is the largest. `k` below 1 or past the length raises `ValueError`.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Sort a copy descending and read index `k - 1`. That is correct. It does more work than the bound asks for when k is small.

### Insight

Keep a min-heap of the k largest values seen so far. The smallest of those k values sits on top. A new value joins the heap, and if the heap grows past k you throw away that top. The thrown value is not in the top k. When the scan ends, the top is the kth largest.

### Walk `[3, 2, 1, 5, 6, 4]` with k = 2

The heap never holds more than two values. After 3 and 2 it holds both. 1 is smaller than both, so it enters and is thrown away. 5 throws away 2. 6 throws away 3. 4 enters and is thrown away. The heap holds 5 and 6. The top is 5, which is the 2nd largest.

k = 1 keeps only the largest, so the answer is 6. k = 6 keeps every value, so the top is the smallest, 1.

`[3, 3]` with k = 2 keeps both threes. The top is 3. Duplicates are real ranks.

### Cost

- Time: O(n log k).
- Memory: O(k).

## 3. The code

Write this version on the sheet.

### Best solution

```python
import heapq


def kth_largest(values: list[int], k: int) -> int:
    if k < 1 or k > len(values):
        raise ValueError("k must be from 1 through the length")
    best: list[int] = []
    for value in values:
        heapq.heappush(best, value)
        if len(best) > k:
            heapq.heappop(best)
    return best[0]
```

This is the same code as `reference.py`.

## Follow-ups

- Return the k smallest values, not one rank. The heap flips, and you keep every value in it.
- A stream. Each new value may change the kth largest, and you still store only k of them.
- Duplicates should count once. Unique the values, then pick the rank.

## Close the interview

"A min-heap of size k holds the largest k values. I push each value and pop when the heap grows past k. The top is the kth largest. I do not touch the input list."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
