# Running median

Keep a stream of integers and report the median of everything added so far.

## What the median is

`add` appends one occurrence. Duplicates stay. The stream remembers every add.

`median` does not remove anything. Calling it twice, with no add between, returns the same number.

Put the values in numeric order, not in the order they were added. The median is the middle of that numeric order.

When the count is odd, the median is the middle value. Three values, it is the second in numeric order. One value, it is that value.

When the count is even, the median is the mean of the two middle values. Keep the fraction. Do not round to an integer. The mean of 1 and 2 is 1.5, not 1. Two equal values have that value as their mean.

The middle of the add order is not the median. After adding 3, then 1, then 2, the adds in order are 3, 1, 2. The middle add is 1. The numeric order is 1, 2, 3, so the median is 2.

## Contract

```python
class RunningMedian:
    def add(self, value: int) -> None: ...
    def median(self) -> float: ...
```

```javascript
export class RunningMedian {
  add(value) {}
  median() {}
}
```

A new `RunningMedian` is empty. `median` on an empty stream raises `ValueError`.

Each `add` and each `median` must take O(log n) time or better, where `n` is how many values are stored. Library data structures are allowed.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
stream = RunningMedian()
stream.add(1)
stream.median() == 1
stream.add(2)
stream.median() == 1.5
stream.add(3)
stream.median() == 2
```

One value, the median is 1. Two values, the two middles are 1 and 2, and their mean is 1.5. Three values, numeric order `1, 2, 3`, the middle is 2. The earlier medians stay available only as past answers. `median` always reports the stream as it is now.

A fresh stream. Add 3. The median is 3. Add 1. Numeric order is `1, 3`, so the median is 2, the mean of 1 and 3. Add 2. Numeric order is `1, 2, 3`, so the median is 2. That 2 is the middle value, not a rounded mean.

A fresh stream. Add 5, then 5. The median is 5. The two middle values are both 5.

`RunningMedian().median()` raises. Nothing has been added.

## Constraints

- Up to 100_000 additions.
- Each operation must take O(log n) time or better for `n` values so far. Library data structures are allowed.

## In the interview

How would the requirements change if the median covered only the last 100 additions? Consider a value that appears more than once.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 64
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
