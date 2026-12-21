# Band median

`k` is odd. Slide a window of `k` values across `values`. Return the median of each window.

Running median, kata 64, has no fixed window. Window peaks, kata 35, is the maximum. The median is the middle value after sorting the window. Because `k` is odd, there is one middle, not an average of two.

## Contract

```python
def band_median(values: list[int], k: int) -> list[int]:
```

```javascript
export function bandMedian(values, k) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
band_median([1, 3, -1, -3, 5, 3, 6, 7], 3) == [1, -1, -1, 3, 5, 6]
band_median([1], 1) == [1]
```

The first window `1, 3, -1` sorts to `-1, 1, 3`, so the median is 1, not the newest value `-1`. The next window `3, -1, -3` sorts to `-3, -1, 3`, so the median is `-1`.

## Constraints

- `k` is odd and at least 1. It is at most the length.
- Return one median per window, in order.
- A window of 1 returns each value itself.

## In the interview

Window peaks only tracks a maximum. What do you track so the middle value of a leaving window is still cheap to read?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 114
```
