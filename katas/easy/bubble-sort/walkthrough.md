# Walkthrough: Bubble sort

Open this when you have a solution, or when you want the lesson.

![Bubble sort](sort.gif)

Each bar is one value. The red bar is under comparison. [Simpsons contributor, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sorting_bubblesort_anim.gif), CC BY-SA 3.0.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Walk neighboring values and swap them when they are out of order. Repeat until a pass makes no swap.

### Gotchas

- Swapping on `>=`. Equal neighbors would trade places, and the sort would not be stable.
- Forgetting the early exit. The algorithm is still correct, and a sorted input stays quadratic.
- Sorting the caller's list. Copy first.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

A full pass of neighbor swaps, repeated until the list is ordered.

### Insight

One pass bubbles the largest value to the end. The next pass can ignore that end. Stop when a pass swaps nothing.

### Walk `[5, 1, 4, 2]`

Pass one swaps 5 with 1, then 5 with 4, then 5 with 2. The list is `[1, 4, 2, 5]`. Pass two swaps 4 with 2. The list is `[1, 2, 4, 5]`. Pass three swaps nothing and stops.

A swap happens only when the left value is greater, so equal values keep their order.

### Cost

- Time: O(n^2) comparisons. A sorted list finishes in one pass, O(n).
- Memory: O(n) for the copy. The swaps are in place on that copy.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def bubble_sort(values: list[int]) -> list[int]:
    ordered = list(values)
    for end in range(len(ordered) - 1, 0, -1):
        swapped = False
        for index in range(end):
            # A strict greater-than keeps equal values in their input order.
            if ordered[index] > ordered[index + 1]:
                ordered[index], ordered[index + 1] = ordered[index + 1], ordered[index]
                swapped = True
        if not swapped:
            break
    return ordered
```

This is the same code as `reference.py`.

## Follow-ups

- Cocktail sort walks the pass in both directions.
- Stop the inner scan where the last swap happened. The tail is already in place.
- Insertion sort does the same adjacent moves, one new value at a time, and is the one you reach for on small lists.

## Close the interview

"I swap neighbors when the left one is greater. Each pass places the next largest value. I stop when a pass swaps nothing."

`interview.md` is this solution as speech. Say it while you write the sheet.

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
