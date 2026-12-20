# Unmakeable change

Find the smallest positive integer amount you cannot make by adding up coins from `coins`.

## Contract

```python
def unmakeable_change(coins: list[int]) -> int:
```

```javascript
export function unmakeableChange(coins) {}
```

Each entry represents one coin you may use at most once. Equal entries represent separate coins. The list may be unsorted. Return `1` for an empty list.

If any coin is worth less than 1, raise `ValueError` in Python or throw `Error` in JavaScript.

## Examples

```python
unmakeable_change([1, 2, 5]) == 4
unmakeable_change([1, 1, 1, 1]) == 5
unmakeable_change([2]) == 1
unmakeable_change([]) == 1
```

With `[1, 2, 5]`, you can make 1, 2 and 3. The coins worth 1 and 2 together fall short of 4, and the 5 alone exceeds it.

## Constraints

- `0 <= len(coins) <= 10_000`
- Aim for O(n log n) time.

## In the interview

How would the answer change if you could use each denomination any number of times? Explain what happens for `[1, 2, 5]` and `[2, 5]`.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 22
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
