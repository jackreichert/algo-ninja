# Digit ways

A digit string encodes letters. `1` is A and `26` is Z. A letter is one digit from 1 through 9, or two digits from 10 through 26. Return how many ways to decode the whole string.
A chunk that is 0 or greater than 26 is not a letter. A leading zero has no decoding. The empty string has 1 way: do nothing.

## Contract

```python
def digit_ways(digits: str) -> int:
```

```javascript
export function digitWays(digits) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
digit_ways("12") == 2
digit_ways("226") == 3
digit_ways("06") == 0
digit_ways("") == 1
```

`12` is AB or L, two ways. `226` is 2|2|6, 22|6, or 2|26, three ways. `06` cannot start with 0, and 06 is not a letter, so it has 0 ways. The empty string is 1 way.

## Constraints

- The string holds digits only, and it may be empty.
- Up to a few thousand digits. One pass is the aim.
- Count decodings of the whole string. A partial decoding does not count.
- The count is exact. It may pass 2^53. In JavaScript, return a number while it fits in a safe integer, and a bigint after that.

## In the interview

A zero can be the second digit of 10 or 20. Why is a leading zero worth no ways, while `10` is one way?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 138
```
