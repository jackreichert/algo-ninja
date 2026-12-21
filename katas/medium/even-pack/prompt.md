# Even pack

Return whether the weights can be split into two groups with equal totals.

## What a split is

Each weight is one item. Equal numbers at different positions are different items. You cannot cut an item into smaller weights.

Put every item into exactly one group. A group may be empty. The groups do not have to hold the same number of items.

The group totals are the sums of the weights in each group. The split works when those two sums are equal. An empty input has two sums of zero, so it works.

If the sum of every weight is odd, the two group sums cannot be equal. An even total is not enough by itself. The items still have to be able to make that half.

## Contract

```python
def even_pack(weights: list[int]) -> bool:
```

```javascript
export function evenPack(weights) {}
```

Return `True` when some split has equal totals. Return `False` when none does.

Raise `ValueError` if any weight is negative. Zero is allowed.

In JavaScript, throw `Error` for `ValueError`. Return `true` or `false`.

## Examples

```python
even_pack([1, 2, 3]) is True
even_pack([1, 5, 6]) is True
even_pack([1, 2, 5]) is False
even_pack([2, 2, 2]) is False
even_pack([1]) is False
even_pack([0, 0]) is True
even_pack([]) is True
```

For `[1, 2, 3]`, the group `1 + 2` matches the group `3`. Both totals are `3`.

For `[1, 5, 6]`, the group `1 + 5` matches the group `6`.

For `[1, 2, 5]`, the total is `8`, so each group would need `4`. The item `5` is already more than `4`. The other two items sum to `3`, which is less than `4`.

For `[2, 2, 2]`, the total is `6`, so each group would need `3`. Every item weighs `2`, and `2` cannot make `3`. One item against the other two is `2` against `4`.

`[1]` puts its only item in one group. The totals are `1` and `0`. `[0, 0]` can put one zero in each group, or both zeros in one group and leave the other empty. Both ways total `0` and `0`.

`even_pack([1, -1])` raises.

## Constraints

- Leave the input data unchanged.
- `0 <= len(weights) <= 200`
- Each weight is at most `100`.
- Aim for time proportional to the count times the total sum.

## In the interview

If the groups also had to contain the same number of items, which examples would change? How would you enforce that condition?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 79
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
