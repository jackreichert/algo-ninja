# Sample kata

Add the integers in `values`. This folder is a template, not a course kata. Replace the contract before you open a pull request.

## Contract

```python
def sample_kata(values: list[int]) -> int:
```

```javascript
export function sampleKata(values) {}
```

An empty list is `0`. Keep every value, including negatives and duplicates.

Edit `solution.py` or `solution.js`.

## Examples

```python
sample_kata([1, 2]) == 3
sample_kata([]) == 0
```

## Constraints

- `0 <= len(values) <= 100_000`
- Aim for one pass and constant extra memory.

```bash
uv run dojo test sample-kata
```
