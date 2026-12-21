# Wiggle sort

Return a rearrangement of `values` where `a0 < a1 > a2 < a3 > ...`. When the length is odd, the list ends on a valley.

The weave is fixed. Sort a copy. Split after `(n + 1) // 2`. Reverse each half. Write the reversed small half on the even indexes and the reversed large half on the odd indexes. Another arrangement that only wiggles is not this result. Leave `values` unchanged.

## Contract

```python
def wiggle_sort(values: list[int]) -> list[int]:
```

```javascript
export function wiggleSort(values) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
wiggle_sort([1, 5, 1, 1, 6, 4]) == [1, 6, 1, 5, 1, 4]
wiggle_sort([1, 3, 2, 2, 3, 1]) == [2, 3, 1, 3, 1, 2]
wiggle_sort([1]) == [1]
```

`[1, 5, 1, 1, 6, 4]` sorts to `[1, 1, 1, 4, 5, 6]`. The split after 3 keeps `[1, 1, 1]` and `[4, 5, 6]`. Reversed, those halves are unchanged and `[6, 5, 4]`. Writing them onto even and odd seats gives `[1, 6, 1, 5, 1, 4]`. The duplicates in the second list only wiggle after the small half is reversed.

## Constraints

- `values` may contain duplicates.
- Up to `100_000` integers.
- Return the weave above, not a different wiggle.
- Leave `values` unchanged.

## In the interview

Why does reversing the small half, instead of writing it in sorted order, keep equals off the neighboring peak?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 194
```
