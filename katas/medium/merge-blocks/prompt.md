# Merge blocks

Combine overlapping periods of on-call coverage. Periods that share an endpoint count as one continuous stretch, even when several periods form a chain.

## Contract

```python
def merge_blocks(blocks: list[tuple[int, int]]) -> list[tuple[int, int]]:
```

```javascript
export function mergeBlocks(blocks) {}
```

A block is an inclusive pair `(start, end)` in Python or `[start, end]` in JavaScript. A block may start and end at the same time. The input may be unsorted.

Return one block per continuous stretch, ordered by increasing start time. Return `[]` for no coverage.

If any block has `end < start`, raise `ValueError` in Python or throw `Error` in JavaScript.

## Examples

```python
merge_blocks([(1, 3), (2, 6), (8, 10), (15, 18)]) == [(1, 6), (8, 10), (15, 18)]
merge_blocks([(1, 4), (4, 5)]) == [(1, 5)]
merge_blocks([(1, 4), (0, 4)]) == [(0, 4)]
merge_blocks([]) == []
```

Blocks `(1, 4)` and `(4, 5)` share time 4. In contrast, `(1, 4)` and `(5, 6)` remain separate.

## Constraints

- `0 <= len(blocks) <= 10_000`
- Starts and ends are integers and may be negative.
- Aim for O(n log n) time.

## In the interview

If blocks arrive in order of start time, when is a stretch of coverage final? Give an example where a late, out-of-order block changes the answer.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 19
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
