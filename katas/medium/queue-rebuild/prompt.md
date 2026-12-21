# Queue rebuild

Each person is `[height, in_front]`. `in_front` is how many people in front of them are at least as tall. Return the queue.

People are unique by the pair. Taller people hide shorter ones from that count, so the count is not the total number of people in front. Leave the input list unchanged.

## Contract

```python
def queue_rebuild(people: list[list[int]]) -> list[list[int]]:
```

```javascript
export function queueRebuild(people) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
queue_rebuild([[7, 0], [4, 4], [7, 1], [5, 0], [6, 1], [5, 2]]) == [[5, 0], [7, 0], [5, 2], [6, 1], [4, 4], [7, 1]]
```

The front person is `[5, 0]`: nobody taller is in front. The other height `5` has two people in front who are at least as tall, `[5, 0]` and `[7, 0]`. `[4, 4]` stands where four taller-or-equal people already precede them.

## Constraints

- Heights are positive integers. `in_front` fits the queue.
- Up to `2_000` people in the tests.
- Leave `people` unchanged.

## In the interview

If you place taller people first, every person already in the queue counts toward `in_front`. Why is the insert index then exactly `in_front`?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 196
```
