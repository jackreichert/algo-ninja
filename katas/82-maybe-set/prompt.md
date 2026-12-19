# Maybe set

A small table remembers strings it might have seen. `add` records a string. `might_contain` is true for every string that was added. It may also be true for a string that was never added. It is false only when the string was definitely never added.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

`bits` is the number of slots, and `bits < 1` raises `ValueError`. A value that is not a string raises `ValueError`.

Use two mixes of the code points. Keep both results in 32 bits.

```text
h1 starts at 2166136261
h1 = ((h1 xor code) * 16777619) mod 2**32
h2 starts at 0
h2 = (h2 * 131 + code) mod 2**32
```

The two slots are `h1 mod bits` and `h2 mod bits`. `add` sets both. `might_contain` is true when both are set.

## Examples

A table of 32 slots does not contain `"maple"` until you add it. After `add("maple")`, `might_contain("maple")` is true.

A table of 1 slot has nowhere else to write. After any add, `might_contain` is true for every string.

## Constraints

- `add` and `might_contain` are O(length of the string).
- The table uses O(bits) memory and does not store the strings.

## In the interview

You are allowed a false yes and you are not allowed a false no. Which of those two failures gets worse as you add more strings, and which one stays impossible?

```bash
uv run dojo test 82
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
