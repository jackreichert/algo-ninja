# Walkthrough: Short codes

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The minimum weighted code length for a prefix-free book. You return the cost, not the bits. One symbol costs 0.

### Gotchas

- Adding the two leaf frequencies again at every level. Add the merged weight once. The leaves pay it through the sum.
- Building one particular tree and encoding symbols when two shapes are legal. The cost is what the prompt asks for.
- Treating a repeated symbol as two leaves. The frequencies belong to one symbol.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Try every binary tree shape on the symbols and score it. The number of shapes grows too fast to list.

### Insight

Joining the two lightest remaining groups is safe. Each join adds its weight to the cost, which is the bit every leaf under that join pays.

### Walk

Frequencies 5, 2, and 1. Join 1 and 2 into 3 and add 3. Join 3 and 5 into 8 and add 8. The cost is 11.

### Cost

- Time: O(n log n).
- Memory: O(n) for the heap.

## 3. The code

Write this version on the sheet.

### Best solution

```python
import heapq


def short_codes(symbols: list[tuple[str, int]]) -> int:
    if not symbols:
        raise ValueError("empty")
    seen: set[str] = set()
    weights: list[int] = []
    for pair in symbols:
        if not isinstance(pair, (list, tuple)) or len(pair) != 2:
            raise ValueError("a symbol needs a frequency")
        symbol, freq = pair
        if not isinstance(symbol, str) or symbol in seen:
            raise ValueError("symbol")
        if type(freq) is not int or freq < 1:
            raise ValueError("frequency")
        seen.add(symbol)
        weights.append(freq)
    if len(weights) == 1:
        return 0
    heapq.heapify(weights)
    cost = 0
    while len(weights) > 1:
        left = heapq.heappop(weights)
        right = heapq.heappop(weights)
        merged = left + right
        # The merged weight is the cost of the new parent. Each leaf pays it once per ancestor.
        cost += merged
        heapq.heappush(weights, merged)
    return cost
```

This is the same code as `reference.py`.

## Follow-ups

- Return one book, mapping each symbol to a bit string. Ties may change the strings. They do not change the cost.
- The alphabet is known to be small and the frequencies are sorted. Say whether the heap is still the story.

## Close the interview

"I join the two lightest groups, add their sum to the cost, and put that sum back. One symbol costs nothing."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
