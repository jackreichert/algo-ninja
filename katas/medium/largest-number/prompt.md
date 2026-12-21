# Largest number

`values` is a list of nonnegative integers. Arrange them to form the largest number. Return that number as a string.

No leading zeros, except the number `0` itself. `[0, 0]` is `"0"`, not `"00"`. Numeric order is the wrong order: `30` before `3` makes a smaller number than `3` before `30`.

## Contract

```python
def largest_number(values: list[int]) -> str:
```

```javascript
export function largestNumber(values) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
largest_number([10, 2]) == "210"
largest_number([3, 30, 34, 5, 9]) == "9534330"
largest_number([0, 0]) == "0"
```

`[10, 2]` puts `2` first because `"210"` is larger than `"102"`. `[3, 30, 34, 5, 9]` orders the strings so each pair prefers the concatenation that reads larger: `9`, then `5`, then `34`, then `3`, then `30`.

## Constraints

- Values are nonnegative integers.
- Up to `100` values. Each value is at most `10**9` in the tests.
- Leave `values` unchanged.

## In the interview

Compare the strings `a + b` and `b + a`, not the integers `a` and `b`. Why does that put `34` ahead of `3`?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 195
```
