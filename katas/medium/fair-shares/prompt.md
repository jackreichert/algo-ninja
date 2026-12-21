# Fair shares

`ratings[i]` is a child's score. Each child gets at least one share. If a child has a strictly higher score than a neighbor, that child gets more shares than that neighbor. Return the minimum total number of shares.

Equal scores do not force unequal shares. A higher child only has to beat the neighbors they outscore, not every child in the row. An empty row totals 0. One child gets 1. Leave `ratings` unchanged.

## Contract

```python
def fair_shares(ratings: list[int]) -> int:
```

```javascript
export function fairShares(ratings) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
fair_shares([1, 0, 2]) == 5
fair_shares([1, 2, 2]) == 4
fair_shares([3, 2, 1]) == 6
fair_shares([]) == 0
```

`[1, 0, 2]` needs `2, 1, 2`. The middle is lowest, and both ends beat it. The total is 5. `[1, 2, 2]` needs `1, 2, 1`. The two 2s are equal, so the last child does not get a third share. The total is 4, not 5. A strictly decreasing row `3, 2, 1` needs `3, 2, 1`.

## Constraints

- Ratings are integers. Only a strictly higher neighbor forces a larger share.
- Each child gets a positive integer number of shares.
- Neighbors are the children immediately left and right, not the whole row.

## In the interview

One left-to-right pass fixes the rising slopes and misses the falling ones. Why does a second pass, right to left, only ever raise a share?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 172
```
