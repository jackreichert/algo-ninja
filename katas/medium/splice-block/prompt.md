# Splice block

Coverage is a list of inclusive blocks, sorted by start, with no overlaps and no touches. Insert one new block. Touching blocks are the same stretch: a block that ends at `t` and a block that starts at `t` merge. Return the blocks sorted by start.

## Contract

```python
def splice_block(blocks: list[tuple[int, int]], block: tuple[int, int]) -> list[tuple[int, int]]:
```

```javascript
export function spliceBlock(blocks, block) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Each block is `(start, end)` with `end >= start`. Raise `ValueError` when any block has `end < start`.

Do not change `blocks`.

## Examples

```python
splice_block([(1, 4), (8, 10)], (3, 9)) == [(1, 10)]
splice_block([(1, 2), (5, 6)], (9, 10)) == [(1, 2), (5, 6), (9, 10)]
splice_block([], (1, 2)) == [(1, 2)]
```

## Constraints

- `0 <= len(blocks) <= 10_000`
- Aim for one pass, O(n) time, and a new list.

## In the interview

The existing blocks might arrive unsorted. What do you sort by, and which merge from the merge-blocks kata do you reuse?

```bash
uv run dojo test 20
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
