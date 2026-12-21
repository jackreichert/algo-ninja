# Expression ways

`expr` is a string of digits and the operators `+`, `-`, and `*`. Return every value you can get by fully parenthesizing it, as a sorted list of unique ints.

Keep the numbers and operators in their original order. If several groupings give the same value, include it once. A single number returns a one-element list.

## Contract

```python
def expression_ways(expr: str) -> list[int]:
```

```javascript
export function expressionWays(expr) {}
```

## Examples

```python
expression_ways("2-1-1") == [0, 2]
expression_ways("2*3-4*5") == [-34, -14, -10, 10]
```

`"2-1-1"` is `(2-1)-1 = 0` or `2-(1-1) = 2`. `"2*3-4*5"` can place the multiplication and the subtraction in more than one grouping, and the distinct results sort as `-34, -14, -10, 10`.

## Constraints

- The characters are digits and `+`, `-`, `*`.
- Numbers in the tests are single digits.
- Up to `20` characters in the tests, so the groupings stay small.

## In the interview

Why can the same split produce one value more than once, and why does the result still list it only once?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 192
```
