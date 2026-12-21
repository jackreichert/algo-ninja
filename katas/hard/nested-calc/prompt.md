# Nested calc

`expr` uses nonnegative integers, `+`, `-`, parentheses, and spaces. There is no multiplication. A minus applies to the following number, or to the following parenthesized group, whichever comes next. Return the integer value.

The result is not a left-to-right reading that ignores parentheses. `1-(2-3)` is 2, not `1-2-3`. Spaces do not change the value. A line that is only `0` is 0.

## Contract

```python
def nested_calc(expr: str) -> int:
```

```javascript
export function nestedCalc(expr) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
nested_calc("(1+(4+5+2)-3)+(6+8)") == 23
nested_calc("1-(2-3)") == 2
nested_calc("0") == 0
nested_calc("-(2+3)") == -5
```

Inside `1-(2-3)`, the group `2-3` is `-1`. The minus in front of the group flips it, so the line is `1 - (-1)`, which is 2. `-(2+3)` is the same rule with nothing in front: the group is 5, and the unary minus makes `-5`.

## Constraints

- Numbers are nonnegative. A unary minus may make the value negative.
- Operators are only `+` and `-`. Parentheses group a subexpression.
- Spaces may appear between tokens.

## In the interview

Desk calc has no parentheses and does have multiply. Here a group is itself a number. When do you apply the sign that was waiting in front of the opening parenthesis?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 165
```
