# Calendar book

`slots` is a list of closed intervals `[start, end]`, in the order they are requested. Walk them in that order. Accept a slot when it shares no time with an already accepted slot.

Sharing an endpoint conflicts. `[10, 20]` and `[20, 30]` both cover time `20`, so the later one is rejected. A rejected slot is not kept, and a later request can still be accepted. Return one boolean per request. In JavaScript, `true` and `false` stand in for `True` and `False`.

## Contract

```python
def calendar_book(slots: list[list[int]]) -> list[bool]:
```

```javascript
export function calendarBook(slots) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
calendar_book([[10, 20], [15, 25], [20, 30]]) == [True, False, False]
calendar_book([[1, 2], [3, 4]]) == [True, True]
```

`[10, 20]` is accepted. `[15, 25]` overlaps it and is rejected, so it does not become a blocker. `[20, 30]` still shares the endpoint `20` with the first accepted slot, so it is rejected too. `[1, 2]` and `[3, 4]` do not share a time.

## Constraints

- Intervals are closed. `start <= end`.
- Up to `1_000` requests. They are not presorted.
- Leave `slots` unchanged.

## In the interview

A rejected slot must not block a later one. Which collection do you test a new request against?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 185
```
