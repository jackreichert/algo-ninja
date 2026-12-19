# Walkthrough: Orderings

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Write every rearrangement of distinct integers. Try unused values from left to right. Copy an ordering when every value has been used.

### Gotchas

- Storing the path list itself. The next choice appends into an ordering you already saved.
- Forgetting to undo the choice. Later branches still see the value as used.
- Sorting a copy and generating lexicographic order when the input is not sorted. The contract follows the input order.
- Repeating a value. The prompt rejects duplicates.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Take the orderings of the tail, and insert the head value into every slot of each of those orderings. That lists every rearrangement. The slot order is not the order this sheet must return.

### Insight

Choose the next value from the unused positions, left to right. Recurse. When the path is as long as the input, save a copy. Then remove the value and mark it unused. The first path takes every value in place, so the first ordering is the input.

### Walk `[1, 2, 3]`

Take `1`, then `2`, then `3`. Save `[1, 2, 3]`. Undo `3` and take the later unused value. There is none at that depth, so undo `2` and take `3`, then the remaining `2`. Save `[1, 3, 2]`.

The six orderings are `[1, 2, 3]`, `[1, 3, 2]`, `[2, 1, 3]`, `[2, 3, 1]`, `[3, 1, 2]`, `[3, 2, 1]`.

### Cost

- Time: O(n * n!). Each of the n! orderings is copied, and the copy is length n.
- Memory: O(n) beyond the output, for the path and the used marks.

## 3. The code

Write the best version on the sheet. The lesser version is here because an interview still asks to see it.

### Best solution

```python
def orderings(values: list[int]) -> list[list[int]]:
    if len(values) != len(set(values)):
        raise ValueError("values must be distinct")
    result: list[list[int]] = []
    used = [False] * len(values)
    path: list[int] = []

    def walk() -> None:
        if len(path) == len(values):
            result.append(path.copy())
            return
        for index, value in enumerate(values):
            if used[index]:
                continue
            used[index] = True
            path.append(value)
            walk()
            path.pop()
            used[index] = False

    walk()
    return result
```

This is the same code as `reference.py`.

### A lesser solution

The tests call `orderings`, and they expect the choose-next-unused order. This insert version is complete and it returns a different order. Use it to explain the idea. Do not paste it onto the sheet.

```python
def orderings_slow(values):
    if len(values) != len(set(values)):
        raise ValueError("values must be distinct")
    if not values:
        return [[]]
    rest = orderings_slow(values[1:])
    built = []
    for ordering in rest:
        for slot in range(len(ordering) + 1):
            built.append(ordering[:slot] + [values[0]] + ordering[slot:])
    return built
```

## Follow-ups

- Values may repeat. At one depth, skip a value equal to the previous choice you tried there.
- Orderings of length k, not of the whole list.
- The next ordering after a given one, written in place.

## Close the interview

"I take unused values from left to right. I save a copy when the path is full, then I undo the choice."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
