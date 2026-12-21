# Lone signal

One signal ID appears once. Every other ID appears exactly twice. Return the ID that appears once.

## What you are given

`signals` is a list of IDs. An ID is an integer. It may be negative, zero, or positive. `-2` and `2` are different IDs. `0` is an ID like any other, not a missing slot.

A nonempty list follows that frequency rule. You do not have to handle an ID that appears three times, or two different IDs that each appear once.

The result is the ID itself. It is not the index where you found it. Position in the list does not matter. A pair may sit together or far apart. The single ID may sit at the front, in the middle, or at the end.

An empty list does not follow the rule. Raise `ValueError` in Python or throw `Error` in JavaScript. Do not invent an ID.

## Contract

```python
def lone_signal(signals: list[int]) -> int:
```

```javascript
export function loneSignal(signals) {}
```

Return the ID that occurs once.

## Examples

```python
lone_signal([7, 3, 5, 3, 7]) == 5
lone_signal([4]) == 4
lone_signal([0, 0, 8]) == 8
```

`[7, 3, 5, 3, 7]` returns `5`. The two `7`s are a pair. The two `3`s are a pair. `5` occurs once, in the middle.

`[4]` returns `4`. A single ID is its own answer.

`[0, 0, 8]` returns `8`. The two zeros are the pair. Zero is not the lone ID here.

`[-2, 4, -2]` returns `4`. The two `-2`s are the pair. The negative sign does not make them different from each other.

`[9, 9, 1, 2, 2]` returns `1`. The lone ID is neither the first value nor the last.

`[]` raises.

## Constraints

- Leave the input data unchanged.
- `1 <= len(signals) <= 100_000`
- Aim for one pass and O(1) extra memory.

## In the interview

Suppose every repeated ID occurs three times. Would your reasoning still hold? Give an example that tests it.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 08
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
