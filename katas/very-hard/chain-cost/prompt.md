# Chain cost

`dims` lists matrix sizes in order. Matrix `i` has `dims[i]` rows and `dims[i + 1]` columns. Multiplying a `p` by `q` matrix by a `q` by `r` matrix costs `p * q * r` and leaves a `p` by `r` matrix. Return the minimum cost of multiplying the whole chain. One matrix costs 0. The result is not the cost of multiplying straight from the left.

Parentheses change which middle dimension you pay. The chain itself stays in order. You may not reorder the matrices. Leave `dims` unchanged.

## Contract

```python
def chain_cost(dims: list[int]) -> int:
```

```javascript
export function chainCost(dims) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
chain_cost([30, 35, 15, 5, 10, 20, 25]) == 15125
chain_cost([10, 20]) == 0
chain_cost([10, 20, 30]) == 6000
```

`[10, 20, 30]` is one product, a 10 by 20 times a 20 by 30, and the only cost is `10 * 20 * 30`. There is nothing to parenthesize. The long chain has many splits, and the cheapest of them costs 15125.

## Constraints

- `dims` has at least two positive integers, one more than the number of matrices.
- A single matrix, two entries in `dims`, costs 0.
- A cubic table over the number of matrices is the expected bound.

## In the interview

Two parenthesizations of the same chain can multiply the same matrices and still pay different costs. Which dimension is the one that changes?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 149
```
