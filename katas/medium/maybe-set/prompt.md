# Maybe set

Implement a membership test that can report a possible match for an unseen string but must recognize every string added.

## Contract

```python
class MaybeSet:
    def __init__(self, bits: int) -> None: ...
    def add(self, text: str) -> None: ...
    def might_contain(self, text: str) -> bool: ...
```

```javascript
export class MaybeSet {
  constructor(bits) {}
  add(text) {}
  mightContain(text) {}
}
```

A new table has `bits` slots, all unset. Raise `ValueError` if `bits < 1` or either method receives a non-string.

`add(text)` records the string. Repeated additions have the same effect as one. `might_contain(text)` (`mightContain` in JavaScript) queries the table without changing it.

For each string, start both hashes at the values below. Apply each update once per Unicode code point `code`, in order, using unsigned 32-bit arithmetic.

```text
h1 starts at 2166136261
h1 = ((h1 xor code) * 16777619) mod 2**32
h2 starts at 0
h2 = (h2 * 131 + code) mod 2**32
```

The two slots are `h1 mod bits` and `h2 mod bits`. `add` sets both. `might_contain` is true when both are set.

In JavaScript, throw `Error` for `ValueError`.

## Examples

On a fresh table of 32 slots, `might_contain("maple")` is false. After `add("maple")`, `might_contain("maple")` is true.

A table of 1 slot has nowhere else to write. After any add, `might_contain` is true for every string.

## Constraints

- `add` and `might_contain` are O(length of the string).
- The table uses O(bits) memory and does not store the strings.

## In the interview

Two tables receive the same strings, but one has twice as many slots. How would you compare their rates of false positives?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 82
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
