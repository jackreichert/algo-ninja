# Lone signal

One signal ID appears once and every other ID appears exactly twice. Return the ID that occurs once.

## Contract

```python
def lone_signal(signals: list[int]) -> int:
```

```javascript
export function loneSignal(signals) {}
```

IDs may be negative, zero or positive. A single ID is its own answer. Assume every nonempty list follows the stated frequency rule.

For an empty list, raise `ValueError` in Python or throw `Error` in JavaScript.

## Examples

```python
lone_signal([7, 3, 5, 3, 7]) == 5
lone_signal([4]) == 4
lone_signal([0, 0, 8]) == 8
```

In the first list, `7` and `3` each occur twice. Only `5` occurs once.

## Constraints

- `1 <= len(signals) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

Suppose every repeated ID occurs three times. Would your reasoning still hold? Give an example that tests it.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 08
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
