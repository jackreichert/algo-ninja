# Running median

Numbers arrive one at a time. After each arrival, the median of the numbers so far is available. Odd counts take the middle number. Even counts take the average of the two middle numbers.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

`median` on an empty stream raises `ValueError`.

A library heap is fine. You do not have to build the heap class from kata 13.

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

Add 3, then 1, then 2. The medians are 3, then 2, then 2.

## Constraints

- Up to 100_000 additions.
- Each add and each median is O(log n).

## In the interview

The stream is integers, and the answer may be a half. Where do you keep an equal value so the odd median is the lower middle?

```bash
uv run dojo test 64
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
