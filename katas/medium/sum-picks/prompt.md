# Sum picks

`coins` are distinct positive integers. A coin may be used more than once. Return every combination that adds up to `target`. Order inside a combination does not make a new combination: sort each one ascending. Sort the list of combinations lexicographically.

`[2, 2, 3]` and `[2, 3, 2]` are the same pick. The empty pick is the only combination that sums to 0. When nothing sums to `target`, return an empty list. Leave `coins` unchanged.

## Contract

```python
def sum_picks(coins: list[int], target: int) -> list[list[int]]:
```

```javascript
export function sumPicks(coins, target) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
sum_picks([2, 3, 6, 7], 7) == [[2, 2, 3], [7]]
sum_picks([2], 1) == []
sum_picks([7, 2, 3, 6], 7) == [[2, 2, 3], [7]]
sum_picks([2], 0) == [[]]
```

`[2, 2, 3]` comes before `[7]` because the lists are sorted as lists, not by length. The input `[7, 2, 3, 6]` is not sorted, and the answer is still that same order. A target of 0 is one empty combination, not an empty list of combinations.

## Constraints

- Coins are distinct and positive. A coin may be reused.
- Combinations are sorted ascending, and the outer list is sorted lexicographically.
- Leave the caller's coin list unchanged.

## In the interview

Permutations of the same coins would explode the list. What rule on the search index keeps `[2, 3, 2]` from appearing beside `[2, 2, 3]`?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 160
```
