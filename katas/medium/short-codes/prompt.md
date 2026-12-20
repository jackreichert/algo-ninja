# Short codes

Assign a distinct binary string to each symbol so that no code is a prefix of another. Return the fewest bits needed to encode all occurrences.

## Contract

```python
def short_codes(symbols: list[tuple[str, int]]) -> int:
```

```javascript
export function shortCodes(symbols) {}
```

Each input pair gives a symbol and its frequency. A symbol with frequency `f` and a code of length `b` contributes `f * b` bits to the total. Return only the total. A lone symbol can use the empty code and costs `0`.

Raise `ValueError` for an empty list, a repeated symbol, or any frequency below 1.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
short_codes([("a", 5), ("b", 2), ("c", 1)]) == 11
short_codes([("a", 4)]) == 0
short_codes([("a", 1), ("b", 1)]) == 2
```

One optimal assignment uses `0` for `a`, `10` for `b` and `11` for `c`. It costs `5 * 1 + 2 * 2 + 1 * 2 = 11` bits.

## Constraints

- Up to a few thousand symbols.
- Aim for O(n log n) time. Library data structures are allowed.

## In the interview

Could two different assignments both be optimal? Give an example and justify why no cheaper assignment exists.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 66
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
