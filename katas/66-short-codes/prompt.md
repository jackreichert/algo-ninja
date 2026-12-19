# Short codes

Each symbol has a frequency. A code is a binary string. No code is a prefix of another. The cost of a code book is the frequency of each symbol times the length of its code, summed. Return the smallest such cost.

## Contract

```python
def short_codes(symbols: list[tuple[str, int]]) -> int:
```

```javascript
export function shortCodes(symbols) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

A single symbol costs 0. You do not need to return the codes. The cost is the same for every optimal book.

Raise `ValueError` when the list is empty, a frequency is below 1, or a symbol is repeated.

A library heap is fine.

## Examples

```python
short_codes([("a", 5), ("b", 2), ("c", 1)]) == 11
short_codes([("a", 4)]) == 0
short_codes([("a", 1), ("b", 1)]) == 2
```

`a` can take one bit and the other two share a second bit: `5 * 1 + 2 * 2 + 1 * 2` is 11.

## Constraints

- Up to a few thousand symbols.
- Aim for O(n log n).

## In the interview

Two symbols share a frequency, so two books are legal and shaped differently. Why is the cost still one number?

```bash
uv run dojo test 66
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
