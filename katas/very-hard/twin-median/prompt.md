# Twin median

`left` and `right` are sorted ascending. Return the median of the combined multiset.

An odd count has one middle value. An even count averages the two middle values. Those averages in the tests are integers or end in `.5`. Either list may be empty. Together they hold at least one value. Do not merge the lists just to read the middle.

## Contract

```python
def twin_median(left: list[int], right: list[int]) -> int | float:
```

```javascript
export function twinMedian(left, right) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
twin_median([1, 3], [2]) == 2
twin_median([1, 2], [3, 4]) == 2.5
twin_median([], [1]) == 1
```

`[1, 3]` and `[2]` combine as `1, 2, 3`, so the middle is `2`. `[1, 2]` and `[3, 4]` combine as `1, 2, 3, 4`, so the two middle values average to `2.5`. An empty side leaves the median of the other list.

## Constraints

- Both lists are sorted. Duplicates may appear.
- Up to `1_000_000` values in total.
- Leave both lists unchanged.

## In the interview

You binary-search how many values to take from the shorter list. What must be true of the two values just left of the cut and the two values just right of it?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 187
```
