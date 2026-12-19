# Walkthrough: Rising run

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The length of the longest strictly increasing subsequence. Equals do not count as an increase.

### Gotchas

- Requiring the values to be adjacent. A run may skip.
- Extending a run on an equal value. The run must be strict.
- Thinking the tails list is itself the run. It is the best ending value for each length, and those values may come from different runs.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Let `best[i]` be the longest run ending at `i`. It is one more than the best earlier value that is strictly smaller. That is O(n^2) and easy to say.

### Insight

Keep the smallest tail of every run length found so far, in increasing order. A new value binary-searches the first tail it can replace. Replacing a tail does not change the lengths you can already build. Appending a tail means a longer run exists.

### Walk

`[3, 1, 2, 1, 8]`. Tails become `[3]`, then `[1]`, then `[1, 2]`, then `[1, 2]` again, then `[1, 2, 8]`. The length is 3. The tails are not the only run. They are the easiest endings.

### Cost

- Time: O(n log n) from the binary search.
- Memory: O(n) for the tails.

## 3. The code

Write this version on the sheet.

### Best solution

```python
import bisect


def rising_run(values: list[int]) -> int:
    tails: list[int] = []
    for value in values:
        # bisect_left keeps the run strict. An equal tail is replaced, not extended.
        index = bisect.bisect_left(tails, value)
        if index == len(tails):
            tails.append(value)
        else:
            tails[index] = value
    return len(tails)
```

This is the same code as `reference.py`.

## Follow-ups

- Return one run, not the length. Store the previous index whenever you place a tail.
- The run must increase by at least `gap`. The comparison inside the search changes. The shape of the tails does not.

## Close the interview

"I keep the smallest tail of each run length. A new value replaces the first tail it can, and it extends the list only when it is larger than every tail."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
