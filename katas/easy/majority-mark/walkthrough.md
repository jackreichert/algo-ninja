# Walkthrough: Majority mark

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the single value that appears more than half the time.

### Gotchas

- Returning the first value, or the last value, fails as soon as the majority is not sitting on that end.
- A count of equal votes is not a tie here. The prompt promises a strict majority, so the surviving candidate is the answer.

## 2. The solutions

### Slow version

Count every value in a map and return the one whose count is more than half the length. That is correct and uses extra memory.

### Insight

Each copy of the majority can cancel one non-majority value and still have copies left. Keep one candidate. Add one when the value matches and subtract one when it does not. A count of zero means the values so far cancelled out, so the next value starts a new candidate.

### Walk `[2, 2, 1, 1, 1, 2, 2]`

- `2` then `2` leaves the candidate `2` with count 2.
- Three `1` values drop that count through 1 and 0, then set the candidate to `1`.
- The last two `2` values replace `1` and finish on `2`.

### Cost

One pass, constant extra memory.

## 3. The code

```python
def majority_mark(values: list[int]) -> int:
    # A strict majority survives every cancellation.
    count = 0
    candidate = values[0]
    for value in values:
        if count == 0:
            candidate = value
        count += 1 if value == candidate else -1
    return candidate
```

## Follow-ups

What would you have to add if the prompt did not promise that a majority exists?

How would you report every value that appears more than `len(values) / 3` times?
