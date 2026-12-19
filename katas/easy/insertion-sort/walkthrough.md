# Walkthrough: Insertion sort

Open this when you have a solution, or when you want the lesson.

![Insertion sort](sort.gif)

Each bar is one value. The red bar is the value being inserted into the sorted prefix. [Suaudeau, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sorting_insertion_sort_anim.gif), CC BY-SA 4.0.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Take each next value and insert it into the sorted prefix by shifting larger values one step to the right.

### Gotchas

- Using `>=` in the shift test. Equal values would pass each other, and the sort would not be stable.
- Swapping all the way down instead of shifting. It is correct and it does more writes.
- Sorting the caller's list. Copy first.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

The prefix before the current index is sorted. Open a hole and shift larger prefix values right until the hole is the home of the current value.

### Insight

One new value joins a sorted prefix. Values that are greater slide right. Equals do not slide, so the newer equal stays to the right.

### Walk `[5, 1, 4, 2]`

1 slides in front of 5. The list is `[1, 5, 4, 2]`. 4 slides in front of 5. The list is `[1, 4, 5, 2]`. 2 slides until it sits after 1. The list is `[1, 2, 4, 5]`.

On `[2, 2, 1]`, the second 2 does not pass the first 2. Then 1 slides in front of both.

### Cost

- Time: O(n^2) shifts in the worst case. O(n) when the list is already sorted.
- Memory: O(n) for the copy. O(1) extra on that copy.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def insertion_sort(values: list[int]) -> list[int]:
    ordered = list(values)
    for index in range(1, len(ordered)):
        current = ordered[index]
        hole = index - 1
        # A strict greater-than keeps an equal value to the left.
        while hole >= 0 and ordered[hole] > current:
            ordered[hole + 1] = ordered[hole]
            hole -= 1
        ordered[hole + 1] = current
    return ordered
```

This is the same code as `reference.py`.

## Follow-ups

- Binary insertion finds the hole with binary search. The shifts still cost linear time per insert.
- Shell sort insertion-sorts every h-th value, then shrinks h.
- Timsort finds natural runs and merges them. A short run is insertion sorted.

## Close the interview

"The prefix is sorted. I take the next value and shift greater prefix values one step right until the hole is in place. I shift only on a strictly greater value, so equals stay in order."

`interview.md` is this solution as speech. Say it while you write the sheet.

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
