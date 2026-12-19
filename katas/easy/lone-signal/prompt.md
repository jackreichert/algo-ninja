# Lone signal

Each signal id appears twice, except one id that appears once. Return the id that appears once.

## Contract

```python
def lone_signal(signals: list[int]) -> int:
```

```javascript
export function loneSignal(signals) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Ids may be negative or zero. The list is pairs plus one lone id. You do not have to detect a different shape. Raise `ValueError` when the list is empty. A list of one id is that id.

## Examples

```python
lone_signal([7, 3, 5, 3, 7]) == 5
lone_signal([4]) == 4
lone_signal([0, 0, 8]) == 8
```

## Constraints

- `1 <= len(signals) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

Every id appears three times except one that appears once. Which bit operation still isolates the lone id, and why does a single xor fail?

```bash
uv run dojo test 08
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
