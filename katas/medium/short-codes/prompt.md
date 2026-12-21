# Short codes

Give each symbol a distinct binary code so that no code is a prefix of another. Return the fewest bits needed to encode every occurrence.

## What you are counting

Each input pair is a symbol and how often it occurs. A symbol that occurs `f` times, with a code `b` bits long, costs `f * b` bits. Add those costs. Return only the total. Do not return the codes.

A code is a string of bits, each bit `0` or `1`. The empty string is a code of length 0. It is a prefix of every code, including itself. It is legal only when it is the only code. One symbol can use it, and the total is 0. Two or more symbols cannot give any of them the empty code, because it would be a prefix of the others.

No code may be a prefix of a different symbol's code. If one code is `10`, no other code may be `10`, `1`, or `100`. The codes have to be distinct, which that rule already forces.

The total is the minimum over assignments that obey the rule. An assignment that is prefix-free but uses longer codes is not the answer when a shorter assignment exists. Two different assignments may share the same total. You return the number, so either assignment is fine.

The symbol text does not appear in the result. Repeated symbols are an error, not a reason to add the frequencies.

## Contract

```python
def short_codes(symbols: list[tuple[str, int]]) -> int:
```

```javascript
export function shortCodes(symbols) {}
```

Return that minimum total.

Raise `ValueError` for an empty list, a repeated symbol, or any frequency below 1. A frequency of 0 is below 1.

In JavaScript, pairs arrive as arrays of a string and a number. Throw `Error` for `ValueError`.

Library data structures are allowed.

## Examples

```python
short_codes([("a", 5), ("b", 2), ("c", 1)]) == 11
short_codes([("a", 4)]) == 0
short_codes([("a", 1), ("b", 1)]) == 2
```

One assignment that meets the minimum uses `0` for `a`, `10` for `b`, and `11` for `c`. None of those is a prefix of another. The cost is `5 * 1 + 2 * 2 + 1 * 2 = 11`.

One symbol uses the empty code and costs 0. It does not need a bit, because nothing else could be confused with it.

Two symbols each need a one-bit code, `0` and `1`. The total is `1 * 1 + 1 * 1 = 2`. Giving one of them the empty code would make that code a prefix of the other.

```python
short_codes([("a", 1), ("b", 1), ("c", 1), ("d", 1)]) == 8
short_codes([("a", 3), ("b", 3), ("c", 3), ("d", 3)]) == 24
```

Four symbols can use `00`, `01`, `10`, and `11`. Each code is 2 bits, and none is a prefix of another. Four occurrences at frequency 1 cost `4 * 1 * 2 = 8`. Codes of lengths 1, 2, 3, and 3 can also be prefix-free, and they cost 9, which is worse. The answer is 8, not 9.

Four symbols at frequency 3, each with a 2-bit code, cost `4 * 3 * 2 = 24`.

These raise: `[]`, `[("a", 0)]`, and `[("a", 1), ("a", 2)]`.

## Constraints

- Leave the input data unchanged.
- Up to a few thousand symbols.
- Aim for O(n log n) time. Library data structures are allowed.

## In the interview

Could two different assignments both be optimal? Give an example and justify why no cheaper assignment exists.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 66
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
