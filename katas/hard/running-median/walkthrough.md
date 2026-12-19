# Walkthrough: Running median

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The median after every arrival. Odd counts return the middle number. Even counts return the average of the two middle numbers. An empty stream has no median.

### Gotchas

- Sorting the whole stream on every add. That is correct and too slow for the bound.
- Letting the large half grow longer than the small half. The odd median then comes from the wrong side.
- Sending equals to the large half. The two middles swap, and an odd count reports the higher middle.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Append the number and sort. The middle of the sorted list is the median. Each add costs O(n log n).

### Insight

Two heaps split the stream at the median. The max of the low half and the min of the high half are the only numbers the median can be. Balance the sizes after each add.

### Walk

Add 1. The low half holds 1, and the median is 1. Add 2. The halves hold 1 and 2, and the median is 1.5. Add 3. It joins the high half, which is now longer, so 2 moves to the low half. Low holds 1 and 2, high holds 3, and the median is 2.

### Cost

- Time: O(log n) per add. O(1) per median.
- Memory: O(n) for the two heaps.

## 3. The code

Write this version on the sheet.

### Best solution

```python
import heapq


class RunningMedian:
    def __init__(self) -> None:
        self.low: list[int] = []
        self.high: list[int] = []

    def add(self, value: int) -> None:
        # Equals stay on the low side, so an odd count reports the lower middle.
        if not self.low or value <= -self.low[0]:
            heapq.heappush(self.low, -value)
        else:
            heapq.heappush(self.high, value)
        if len(self.low) > len(self.high) + 1:
            heapq.heappush(self.high, -heapq.heappop(self.low))
        elif len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def median(self) -> float:
        if not self.low:
            raise ValueError("empty")
        if len(self.low) > len(self.high):
            return float(-self.low[0])
        return (-self.low[0] + self.high[0]) / 2
```

This is the same code as `reference.py`.

## Follow-ups

- Also return the median as a fraction in lowest terms, so 1.5 is 3/2 with no float.
- Remove an arbitrary earlier value. You need a way to delete from the middle of a heap, not only the top.

## Close the interview

"The low half is a max-heap and may hold one extra value. Equals stay there. The median is the low top, or the average of the two tops."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
