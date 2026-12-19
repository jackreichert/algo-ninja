# Walkthrough: Merge sort

Open this when you have a solution, or when you want the lesson.

![Merge sort](sort.gif)

Each mark is one value. The list splits, then the halves merge back into order. [Nuno Nogueira, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Merge_sort_animation.gif), CC BY-SA 2.5.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Split the list in half until each piece has one value. Merge those pieces back together in order.

### Gotchas

- Using `<` in the merge. An equal value from the right run would jump ahead of the left run.
- Merging in place without a buffer. It is possible and it is a different algorithm.
- Forgetting the base case. A one-value list must return a copy, not recurse forever.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Recurse on both halves, then merge two sorted lists with two pointers.

### Insight

A list of one value is sorted. Merging two sorted lists is a linear scan. The left head wins a tie, so earlier equals stay earlier.

### Walk `[5, 1, 4, 2]`

Split into `[5, 1]` and `[4, 2]`. Those split into `[5]`, `[1]`, `[4]`, and `[2]`.

Merge `[5]` and `[1]` into `[1, 5]`. Merge `[4]` and `[2]` into `[2, 4]`. Merge those into `[1, 2, 4, 5]`.

On a tie, `<=` takes the left run first.

### Cost

- Time: O(n log n) on every input.
- Memory: O(n) for the merged lists, plus O(log n) stack frames.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def merge_sort(values: list[int]) -> list[int]:
    if len(values) < 2:
        return list(values)
    mid = len(values) // 2
    left = merge_sort(values[:mid])
    right = merge_sort(values[mid:])
    return _merge(left, right)


def _merge(left: list[int], right: list[int]) -> list[int]:
    merged: list[int] = []
    left_index = 0
    right_index = 0
    while left_index < len(left) and right_index < len(right):
        # Equal heads take the left run.
        if left[left_index] <= right[right_index]:
            merged.append(left[left_index])
            left_index += 1
        else:
            merged.append(right[right_index])
            right_index += 1
    merged.extend(left[left_index:])
    merged.extend(right[right_index:])
    return merged
```

This is the same code as `reference.py`.

## Follow-ups

- Bottom-up merge sort walks widths of 1, 2, 4, and so on. No recursion.
- Merge k sorted lists. A heap of the current heads does that. Kata 39 is the two-list case.
- Timsort is merge sort on natural runs, with insertion sort for short runs.

## Close the interview

"I split until each piece has one value, then I merge. During a merge I take the smaller head, and on a tie I take the left head. Every input is O(n log n), and the merge buffer is linear."

`interview.md` is this solution as speech. Say it while you write the sheet.

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
