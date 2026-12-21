# Choice set

`values` may repeat. Return every unique subset. Sort each subset ascending, and sort the list of subsets lexicographically. The empty subset comes first.

Power set, kata 72, has distinct values. Here a repeated value must not create a second copy of the same subset. `[2, 2]` is one subset that uses both 2s, and `[2]` appears once.

## Contract

```python
def choice_set(values: list[int]) -> list[list[int]]:
```

```javascript
export function choiceSet(values) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
choice_set([1, 2, 2]) == [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]
choice_set([]) == [[]]
```

`[1, 2, 2]` has three positions, so a careless power set lists eight subsets. Two of those repeat `[1, 2]` and `[2]`. The unique sorted list has six rows, and `[]` is first.

## Constraints

- Sort each subset. Sort the subsets lexicographically.
- Use a value only as often as it appears.
- An empty input returns `[[]]`.

## In the interview

Power set can take or skip each distinct value. What do you skip when the next value equals the one you just refused?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 117
```
