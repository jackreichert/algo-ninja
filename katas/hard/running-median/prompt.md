# Running median

Implement a stream of integers that can report its current median after any number of additions.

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

A new `RunningMedian` starts empty. Each `add(value)` records one occurrence, including duplicates.

`median()` leaves the stream unchanged. In numerical order, the median is the middle value for an odd count and the mean of the two middle values for an even count. Keep any fractional part. Raise `ValueError` if the stream is empty.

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

In a fresh stream, add 3, then 1, then 2. The medians are 3, then 2, then 2.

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
