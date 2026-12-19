# Walkthrough: Quick sort

Open this when you have a solution, or when you want the lesson.

![Quick sort](sort.gif)

Each bar is one value. Red marks the pivot. [RolandH, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sorting_quicksort_anim.gif), CC BY-SA 3.0.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Pick a pivot, partition the other values into those smaller than the pivot and those larger, then sort the two sides.

### Gotchas

- Recursing on the pivot's own index. The pivot is already home. Recurse on the two strict sides.
- Forgetting that a sorted input is the worst case for a fixed end pivot.
- Claiming the sort is stable. Partition swaps do not preserve the order of equal values.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Partition around a pivot, then recurse on each side. The sides are shorter, so the recursion ends.

### Insight

Lomuto partition walks the window once. Values smaller than the pivot swap into a growing left region. The pivot swaps into the boundary. Recurse on the smaller side and process the larger side in the current loop. Each recursive call gets at most half the remaining elements.

### Walk `[5, 1, 4, 2]` with the last value as pivot

The window is the whole list and the pivot is 2. 1 is the only value smaller than 2, so it swaps into index 0. The list is `[1, 5, 4, 2]`. The pivot swaps into index 1. The list is `[1, 2, 4, 5]`.

The left side is `[1]`. The right side is `[4, 5]`, already in order after its own partition.

### Cost

- Time: O(n log n) average. O(n^2) when every partition is lopsided. A sorted or reverse-sorted list does that with this pivot.
- Memory: O(log n) stack even in the worst case, plus O(n) for the returned copy. The sort itself is in place on a copy.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def quick_sort(values: list[int]) -> list[int]:
    ordered = list(values)
    _quick(ordered, 0, len(ordered) - 1)
    return ordered


def _quick(ordered: list[int], lo: int, hi: int) -> None:
    # Each recursive call handles at most half of the remaining values.
    while lo < hi:
        pivot = _partition(ordered, lo, hi)
        if pivot - lo < hi - pivot:
            _quick(ordered, lo, pivot - 1)
            lo = pivot + 1
        else:
            _quick(ordered, pivot + 1, hi)
            hi = pivot - 1


def _partition(ordered: list[int], lo: int, hi: int) -> int:
    pivot = ordered[hi]
    store = lo
    for index in range(lo, hi):
        if ordered[index] < pivot:
            ordered[store], ordered[index] = ordered[index], ordered[store]
            store += 1
    ordered[store], ordered[hi] = ordered[hi], ordered[store]
    return store
```

This is the same code as `reference.py`.

## Follow-ups

- Swap a random index into the pivot slot before you partition.
- Three-way partition keeps one region for values equal to the pivot. An all-equal input then takes linear time.
- Introsort switches to heap sort when the recursion gets too deep. That caps the worst case at O(n log n).

## Close the interview

"I copy the list, then partition around the last value. Smaller values swap to the left, the pivot lands on the boundary, and I sort each side. I name the sorted-input worst case before I call this version done."

`interview.md` is this solution as speech. Say it while you write the sheet.

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
