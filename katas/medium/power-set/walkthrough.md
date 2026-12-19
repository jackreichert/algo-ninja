# Walkthrough: Power set

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Every subset, elements in input order, subsets ordered by include-then-skip.

### Gotchas

- Appending the live subset without copying it. Later pops rewrite every answer.
- Skipping before including. The prompt wants the full list first.
- Changing `values`. Build the subset in a separate list.
- Stopping at `n - 1` and forgetting the empty subset. The empty input still returns one subset.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

A bit mask from `0` through `2^n - 1` picks a subset per integer. That is a good answer. This prompt also fixes the order: include the current value before you skip it, so the full list is first and the empty subset is last.

### Insight

One recursive walk. At each index, append the value and go deeper, then pop it and go deeper again. At the end of the input, store a copy of the current subset.

### Walk `[1, 2]`

Include 1, include 2. Store `[1, 2]`.

Pop 2 and skip it. Store `[1]`.

Pop 1 and skip it. Include 2. Store `[2]`.

Skip 2. Store `[]`.

An empty input stores one empty subset and returns. Each stored list is a copy, so later pops do not change answers you already recorded.

### Cost

- Time: O(n * 2^n). You write n elements across 2^n subsets.
- Memory: O(n) for the current subset, plus the answer.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def power_set(values: list[int]) -> list[list[int]]:
    result: list[list[int]] = []
    subset: list[int] = []

    def walk(index: int) -> None:
        if index == len(values):
            result.append(subset.copy())
            return
        subset.append(values[index])
        walk(index + 1)
        subset.pop()
        walk(index + 1)

    walk(0)
    return result
```

This is the same code as `reference.py`.

## Follow-ups

- Subsets that sum to a target. When every value is positive, stop a branch that already passed the target.
- Permutations. Choose each unused value, or swap into the current slot.
- Repeated values. At one depth, skip a duplicate after you have already used that value.

## Close the interview

"At each index I include the value and recurse, then skip it and recurse. I store a copy when I reach the end. Include-before-skip puts the full list first and the empty subset last."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
