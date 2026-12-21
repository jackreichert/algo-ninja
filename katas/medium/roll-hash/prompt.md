# Roll hash

Return every start index of `needle` inside `haystack`, including overlaps. Compare the slice when a rolling hash matches, so a hash collision is not a hit.

An empty needle returns `[]`, not a list of every index. A needle longer than the haystack returns `[]`.

## Contract

```python
def roll_hash(haystack: str, needle: str) -> list[int]:
```

```javascript
export function rollHash(haystack, needle) {}
```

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

What error would a collision cause if your implementation treated matching hashes as proof of equality?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 115
```
