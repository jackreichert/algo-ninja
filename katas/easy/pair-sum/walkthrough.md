# Walkthrough: Pair sum

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Find two different indexes whose values add up to a target. If several pairs work, return the one you can prove first while scanning left to right.

### Gotchas

- Storing the index before the lookup. `[5]` with target `10` would return `[0, 0]`.
- Overwriting an earlier index. The first index is the one you want to keep.
- Returning the values instead of the indexes.
- Sorting. A sort lets you use two pointers, but it costs O(n log n) and you must keep the original indexes.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Check every pair with two loops. That is correct and costs O(n²) time and O(1) extra memory. Say that, then improve it.

### Insight

Each value needs one complement: `target - value`. Remember the index of each value you have already passed. When the complement is already in that map, you have the pair.

Look up the complement before you store the current index. That stops a single value from pairing with itself when `2 * value == target`.

Keep the first index for a repeated value. A later copy is not a better left side, and the scan already returns the earliest finish.

### Walk `[2, 7, 11, 15]`, target `9`

- See 2. The complement 7 is missing. Remember 2 at index 0.
- See 7. The complement 2 is at index 0. Return `[0, 1]`.

### Cost

- Time: O(n). One pass, and each map operation is O(1) on average.
- Memory: O(n) for the map.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def pair_sum(values: list[int], target: int) -> list[int] | None:
    seen: dict[int, int] = {}
    for index, value in enumerate(values):
        need = target - value
        if need in seen:
            return [seen[need], index]
        if value not in seen:
            seen[value] = index
    return None
```

This is the same code as `reference.py`.

## Follow-ups

- Every pair, not just one: keep scanning, and store a list of indexes per value.
- The list is sorted and extra memory must be O(1): one pointer at each end. Move the left pointer when the sum is too small, and the right pointer when it is too large.
- Three values that sum to the target: sort, then for each left value run the two-pointer scan on the rest. That costs O(n²).

## Close the interview

"One pass. I store the index of each value I have seen. When the complement is already there, that pair ends earliest. I check the complement before I store the current index, so one slot cannot pair with itself."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
