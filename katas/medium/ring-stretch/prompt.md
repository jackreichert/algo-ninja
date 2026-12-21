# Ring stretch

`values` is a ring of numbers. Return the largest sum of a nonempty contiguous slice. The slice may wrap from the end back to the start. Best stretch, kata 07, is this sum on a line that does not wrap.
A wrap is a prefix plus a suffix. It must leave out at least one value, so the whole list is not counted twice. When every value is negative, return the largest value, not 0. The list has at least one value.

## Contract

```python
def ring_stretch(values: list[int]) -> int:
```

```javascript
export function ringStretch(values) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
ring_stretch([5, -3, 5]) == 10
ring_stretch([-2, -3, -1]) == -1
ring_stretch([1]) == 1
```

`[5, -3, 5]` wraps: the two 5s sum to 10, and the `-3` is the piece left out. The line that does not wrap only reaches 7. All three negatives return `-1`, the largest single value, because a wrap of the whole list is empty and illegal.

## Constraints

- Up to `100_000` values. One pass is the aim.
- Values may be negative or positive. The list is never empty.
- Return the sum only. Do not change `values`.

## In the interview

Best stretch refuses to wrap. When is the ring answer the total minus a middle slice, and when is that subtraction illegal?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 121
```
