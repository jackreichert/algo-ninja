# Drop digits

`digits` is a string of digits. Remove exactly `k` of them. The digits that remain keep their order. Return that number as a string, without leading zeros. If nothing remains, or only zeros remain, return `"0"`.

The result is the smallest number you can keep, not the number with the fewest digits beyond `k`, and not the digits with the zeros left on the front. `"10200"` with one removal becomes `"200"`, not `"0200"` and not `"1000"`.

## Contract

```python
def drop_digits(digits: str, k: int) -> str:
```

```javascript
export function dropDigits(digits, k) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
drop_digits("1432219", 3) == "1219"
drop_digits("10200", 1) == "200"
drop_digits("10", 2) == "0"
drop_digits("112", 1) == "11"
```

From `"1432219"`, dropping the `4`, the `3`, and the `2` that sits after them leaves `"1219"`. Other choices of three digits are larger. From `"112"`, dropping the `2` leaves `"11"`, which is smaller than dropping a `1` and leaving `"12"`.

## Constraints

- `digits` contains only digit characters, and it has no leading zero unless the whole string is `"0"`.
- `k` is at least 0 and at most the length of `digits`.
- Relative order of the surviving digits stays fixed.

## In the interview

A digit that is larger than the digit after it is the one you want gone, while removals remain. Why does a stack make that neighbor check cheap?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 166
```
