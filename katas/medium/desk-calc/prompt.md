# Desk calc

`expr` is an arithmetic line of nonnegative integers, `+`, `-`, `*`, `/`, and spaces. There are no parentheses. `*` and `/` happen before `+` and `-`, and they associate left to right. Division truncates toward zero. Return the integer value.

The result is not left-to-right arithmetic that ignores precedence. `3+2*2` is 7, not 10. `3/2` is 1, not 1.5, and a negative intermediate also truncates toward zero rather than toward negative infinity.

## Contract

```python
def desk_calc(expr: str) -> int:
```

```javascript
export function deskCalc(expr) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
desk_calc("3+2*2") == 7
desk_calc(" 3/2 ") == 1
desk_calc("3+5 / 2") == 5
desk_calc("1-5/2") == -1
```

Spaces do not change the value. `5 / 2` truncates to 2, and `3 + 2` is 5. In `1-5/2` the division still happens first: `5 / 2` is 2, and `1 - 2` is `-1`. Flooring the division instead of truncating would be a different answer once a term is negative.

## Constraints

- Integers in the expression are nonnegative. The value of the whole line may be negative.
- Operators are `+`, `-`, `*`, and `/`. There are no parentheses.
- Division truncates toward zero. Spaces may appear anywhere a separator is legal.

## In the interview

A single left-to-right total cannot apply `*` later than `+`. What do you push so a later `*` can still see the previous term?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 164
```
