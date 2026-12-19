# Walkthrough: Selection sort

Open this when you have a solution, or when you want the lesson.

![Selection sort](sort.gif)

Each bar is one value. The marked bar is the one the scan is holding. [Suaudeau, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sorting_selection_sort_anim.gif), CC BY-SA 4.0.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Build the ordered list from the left. Each step selects the smallest value still sitting in the unsorted suffix and swaps it into place.

### Gotchas

- Swapping equal values from later in the list. That is why this sort is not stable.
- Looking for a data-dependent early exit. The inner scan still walks the suffix.
- Sorting the caller's list. Copy first.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

For each position, scan the rest of the list, then swap the minimum into that position.

### Insight

The scan finds the minimum of the unsorted suffix. One swap places it. The prefix grows by one.

### Walk `[5, 1, 4, 2]`

Position 0 takes 1 from index 1. The list is `[1, 5, 4, 2]`. Position 1 takes 2. The list is `[1, 2, 4, 5]`. Position 2 finds 4 already in place. The last value is 5.

The number of scans does not depend on how sorted the input was.

### Cost

- Time: O(n^2) comparisons, always.
- Memory: O(n) for the copy. O(1) extra on that copy.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def selection_sort(values: list[int]) -> list[int]:
    ordered = list(values)
    for start in range(len(ordered)):
        smallest = start
        for index in range(start + 1, len(ordered)):
            if ordered[index] < ordered[smallest]:
                smallest = index
        ordered[start], ordered[smallest] = ordered[smallest], ordered[start]
    return ordered
```

This is the same code as `reference.py`.

## Follow-ups

- Heapsort is the same idea, select the next extreme, with a heap so each selection is logarithmic.
- Choose the maximum and grow a sorted suffix instead of a sorted prefix. Same bound.
- Insertion sort is the stable quadratic sort. Selection sort is the one with the fewest writes.

## Close the interview

"I grow a sorted prefix. Each step I scan the suffix for its minimum and swap that value into the next open slot. The scan is always quadratic."

`interview.md` is this solution as speech. Say it while you write the sheet.

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
