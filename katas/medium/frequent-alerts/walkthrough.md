# Walkthrough: Frequent alerts

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The `k` most common names. Higher count first. Same count, smaller name first.

### Gotchas

- Sorting the raw log and forgetting to count. Ties and repeats then compare as equal single rows.
- Breaking ties by first-seen order when the prompt asked for name order.
- Putting the largest items in a min-heap without defining "worse" for the tie. The heap will keep an arbitrary name.
- Returning counts as well as names. The contract returns names only.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Sort the whole log and count runs. That works and costs O(n log n) before you even look at `k`. Counting in a map is the direct model of the question.

### Insight

First count. You now have one row per distinct name, not one row per alert.

Sort those rows by `(-count, name)` and take the first `k`. The negation flips the count into descending order. The name stays ascending, which is what the tie-break asks for.

That is the solution to ship in Python. It is short, and the order is obvious.

The interview follow-up is a heap of size `k`. After the count step, push each `(count, name)` into a min-heap that evicts the worse row. Worse means a lower count, or the same count and a larger name. The heap never holds more than `k` rows, so this costs O(n + m log k) after you decide how to order the pair. `m` is the number of distinct names. You still sort the final `k` rows into the required order.

The tests accept either version. The reference uses the sort because the tie-break stays visible.

### Walk `["a", "b", "a", "c", "b", "a"]`, `k = 2`

Counts: `a` 3, `b` 2, `c` 1. Ranked: `a`, `b`, `c`. Take two: `["a", "b"]`.

`["a", "a", "b", "b", "c"]` with `k = 1`: `a` and `b` both have count 2. The smaller name is `a`.

### Cost

Sort version:

- Time: O(n + m log m). Count, then sort the distinct names.
- Memory: O(m).

Heap version:

- Time: O(n + m log k).
- Memory: O(m) for the counts, plus O(k) for the heap.

## 3. The code

Write this version on the sheet.

### Best solution

```python
from collections import Counter


def frequent_alerts(alerts: list[str], k: int) -> list[str]:
    if k < 0:
        raise ValueError("k must be >= 0")
    if k == 0 or not alerts:
        return []
    counts = Counter(alerts)
    ranked = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    return [name for name, _count in ranked[:k]]
```

This is the same code as `reference.py`.

A heap with the same tie-break:

```python
class Rank:
    def __init__(self, count: int, name: str):
        self.count = count
        self.name = name

    def __lt__(self, other: Rank) -> bool:
        if self.count != other.count:
            return self.count < other.count
        return self.name > other.name
```

Push `Rank(count, name)` onto a min-heap. If the heap grows past `k`, pop. The pop removes the lower count, or the larger name when counts match. Sort what remains with the same key as the short solution before you return it.

## Follow-ups

- A stream that does not end. Keep counts, and recompute the top `k` on demand. If `k` is small and the caller asks often, a heap or a sorted map of counts can answer without a full sort each time. Say what you recompute.
- The median of a stream. Two heaps, one for the lower half and one for the upper half.
- Top `k` frequent words in a paragraph. Same algorithm after you split and normalize. Agree on case and punctuation first.

## Close the interview

"I count in one pass. I rank distinct names by count descending and name ascending, and I take `k`. If `k` is much smaller than the number of names, I can keep a heap of size `k` instead of sorting every name."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
