# Maybe set

Build a table of yes-or-no slots. A query must say yes for every string that was added. It may also say yes for a string that was never added.

## What the table stores

`bits` is the number of slots. It is not the length of a string. Each slot is unset or set. A new table has every slot unset.

The table does not store the strings. It stores only the slots. Adding a string sets slots. It does not turn a slot off. Adding the same string again changes nothing.

A query reads slots and does not change them. If every slot that the string names is set, the query says yes. A yes for a string that was never added is a false positive. It is allowed. A no for a string that was added is not allowed.

Two strings can set the same slot. The table cannot tell which string did it. That is why a string you never added can still see both of its slots already set.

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

Raise `ValueError` if `bits < 1`, or if either method receives a value that is not a string.

`add(text)` records the string. `might_contain(text)` (`mightContain` in JavaScript) answers from the slots.

For each string, start both numbers at the values below. Apply each update once per character, in order. `code` is the integer for that character. A Unicode code point is one character. `😀` is one update, not two. In Python, `ord` gives the integer. In JavaScript, `codePointAt` gives the integer.

`xor` is exclusive or, written `^` in both languages. A bit of the result is 1 when the two bits differ.

Use integer arithmetic. After each update, keep the remainder modulo `2**32`. That remainder is an integer from 0 through 4294967295. Do not keep a rounded fraction in its place.

```text
h1 starts at 2166136261
h1 = ((h1 xor code) * 16777619) mod 2**32
h2 starts at 0
h2 = (h2 * 131 + code) mod 2**32
```

The two slot numbers are `h1 mod bits` and `h2 mod bits`. `add` sets both. When both formulas name the same slot, that one slot is enough. `might_contain` is true when every named slot is set.

In JavaScript, throw `Error` for `ValueError`.

## Examples

On a fresh table of 32 slots, `might_contain("maple")` is false. After `add("maple")`, `might_contain("maple")` is true. A second `add("maple")` leaves that answer true.

A table of 1 slot has only slot 0. Any integer modulo 1 is 0, so every string names that slot. Before any add, `might_contain("oak")` is false. After `add("pine")`, the only slot is set, so `might_contain("oak")` and `might_contain("pine")` are both true.

`MaybeSet(0)` raises. On a table of 8 slots, `add(3)` raises.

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
