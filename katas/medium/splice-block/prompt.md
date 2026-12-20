# Splice block

Add one block of coverage to a schedule. Combine any blocks that overlap or share an endpoint, including cases where the new block joins several existing ones.

## Contract

```python
def splice_block(blocks: list[tuple[int, int]], block: tuple[int, int]) -> list[tuple[int, int]]:
```

```javascript
export function spliceBlock(blocks, block) {}
```

A block is an inclusive pair `(start, end)` in Python or `[start, end]` in JavaScript. A block may start and end at the same time. The existing blocks are in increasing order of start time and share no points.

Return a new list in increasing order of start time. Leave `blocks` unchanged. If the schedule is empty, return a list containing just the new block.

If any block has `end < start`, raise `ValueError` in Python or throw `Error` in JavaScript. This applies to both the existing blocks and the new block.

## Examples

```python
splice_block([(1, 4), (8, 10)], (3, 9)) == [(1, 10)]
splice_block([(1, 2), (5, 6)], (9, 10)) == [(1, 2), (5, 6), (9, 10)]
splice_block([], (1, 2)) == [(1, 2)]
```

In the first example, `(3, 9)` overlaps both existing blocks, so coverage runs continuously from 1 through 10.

## Constraints

- `0 <= len(blocks) <= 10_000`
- Aim for one pass, O(n) time, and a new list.

## In the interview

How would your time bound change if the existing blocks could arrive in any order?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 20
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
