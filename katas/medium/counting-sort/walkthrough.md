# Walkthrough: Counting sort

Open this when you have a solution, or when you want the lesson.

![Counting sort](sort.gif)

The animation counts each value, then writes the values back from those counts. [Ahsconnecticut, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CountingSort.gif), CC BY-SA 4.0.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Count how many times each integer appears, then write the values back from the smallest integer to the largest.

### Gotchas

- Indexing a negative value directly. Subtract the minimum first.
- Walking the input left to right while decrementing the prefix. The sort still orders the numbers, and equal values come out reversed.
- Using this when the span dwarfs n. The count array is the cost.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

A comparison sort is O(n log n). When the values are integers in a small span, counting them is enough.

### Insight

A prefix of the counts says how many values are less than or equal to a number. Walk the input from the right and drop each value into that slot. Walking from the right keeps earlier equals on the left.

### Walk `[4, 1, 3, 1]`

The minimum is 1 and the maximum is 4. Counts for 1, 2, 3, 4 are 2, 0, 1, 1. The prefix sums are 2, 2, 3, 4.

From the right: 1 goes to index 1, then 3 goes to index 2, then 1 goes to index 0, then 4 goes to index 3. The list is `[1, 1, 3, 4]`.

The two 1s kept their original order.

### Cost

- Time: O(n + span).
- Memory: O(n + span).

## 3. The code

Write this version on the sheet.

### Best solution

```python
def counting_sort(values: list[int]) -> list[int]:
    if not values:
        return []
    low = min(values)
    high = max(values)
    counts = [0] * (high - low + 1)
    for value in values:
        counts[value - low] += 1
    for index in range(1, len(counts)):
        counts[index] += counts[index - 1]
    ordered = [0] * len(values)
    for value in reversed(values):
        slot = value - low
        counts[slot] -= 1
        ordered[counts[slot]] = value
    return ordered
```

This is the same code as `reference.py`.

## Follow-ups

- Radix sort is counting sort on one digit at a time. It needs this version to be stable.
- A range query can reuse the prefix counts.
- Keys that are not integers. Counting sort does not apply. Use a comparison sort.

## Close the interview

"I count each integer in a span that starts at the minimum. I turn the counts into prefix sums, then I place each input value from right to left. That is O(n + span) and it keeps equal values in order."

`interview.md` is this solution as speech. Say it while you write the sheet.

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
