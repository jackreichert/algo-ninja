# Walkthrough: Lone signal

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The id that appears once, among pairs. The caller guarantees that shape. Constant extra memory.

### Gotchas

- Using addition. Pairs do not cancel under addition when ids can be negative.
- Using a map after you have already said the budget is constant memory.
- Forgetting the empty list.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Count with a map and return the id whose count is 1. That is correct and uses linear memory.

### Insight

Xor cancels a pair, because `x ^ x` is 0 and 0 is the identity. The fold of the whole list is the lone id.

### Walk

`[7, 3, 5, 3, 7]`. `7 ^ 7` cancels, `3 ^ 3` cancels, and 5 remains.

### Cost

- Time: O(n).
- Memory: O(1) extra.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def lone_signal(signals: list[int]) -> int:
    if not signals:
        raise ValueError("empty")
    folded = 0
    for signal in signals:
        # A pair cancels, because x ^ x is 0. The lone id is what remains.
        folded ^= signal
    return folded
```

This is the same code as `reference.py`.

## Follow-ups

- Every id appears three times except one. Count bits modulo 3. A single xor no longer isolates it.
- Return how many bits of the lone id are set. That is a second pass over the bits of one integer.

## Close the interview

"Pairs cancel under xor. I fold the list, and the lone id is what remains."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
