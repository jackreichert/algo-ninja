# Roll hash

Return every start index of `needle` inside `haystack`, including overlaps. Compare the slice when a rolling hash matches, so a hash collision is not a hit.

Needle scan, kata 71, walks a border table. This rolls a hash and checks the slice. An empty needle returns `[]`, not a list of every index. A needle longer than the haystack returns `[]`.

## Contract

```python
def roll_hash(haystack: str, needle: str) -> list[int]:
```

```javascript
export function rollHash(haystack, needle) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
roll_hash("ababa", "aba") == [0, 2]
roll_hash("aaaa", "aa") == [0, 1, 2]
roll_hash("abc", "") == []
roll_hash("abc", "abcd") == []
```

`aaaa` contains `aa` at 0, 1, and 2, because the windows overlap. An empty needle matches nowhere in this contract. It is not index 0.

## Constraints

- Include overlapping starts.
- An empty needle returns `[]`. A needle longer than the haystack returns `[]`.
- A matching hash is not enough. Confirm the characters.

## In the interview

Needle scan never rechecks a window it already aligned. Why does a rolling hash still compare the characters?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 115
```
