# Splice block

Add one block of coverage to a schedule. Join any blocks that overlap the new one or share an endpoint with it, including when the new block connects several old ones.

## What a block is

A block is a pair of integers, `(start, end)` in Python or `[start, end]` in JavaScript. It covers every integer time from `start` through `end`, including both ends. A block may start and end at the same time. That block covers that one time and no other.

Two blocks share time when some integer is in both. Sharing an endpoint counts. A gap of one does not. `(1, 2)` and `(3, 4)` do not share a time. Time `2` is only in the first. Time `3` is only in the second.

The blocks already on the schedule are in increasing order of start time. They share no points with each other. Each later block starts after the previous block has ended, with at least one time between them. You do not have to repair overlaps that were already there. The new block may sit in a gap, touch an endpoint, overlap one block, or overlap several.

Joined blocks become one block. Its start is the earliest start among the new block and the old blocks it shares time with. Its end is the latest end among those same blocks. Old blocks that share no time with the new one stay as they are, with their own start and end.

Return a new list in increasing order of start time. That order is the schedule order, not the order you happened to discover the joins. Leave `blocks` unchanged. The list you return is not the list you were given.

An empty schedule has nowhere to join. Return a list containing just the new block.

`end < start` is not a block. Raise `ValueError` in Python or throw `Error` in JavaScript. This applies to the new block and to every existing block.

## Contract

```python
def splice_block(blocks: list[tuple[int, int]], block: tuple[int, int]) -> list[tuple[int, int]]:
```

```javascript
export function spliceBlock(blocks, block) {}
```

Return the new schedule.

## Examples

```python
splice_block([(1, 4), (8, 10)], (3, 9)) == [(1, 10)]
splice_block([(1, 2), (5, 6)], (9, 10)) == [(1, 2), (5, 6), (9, 10)]
splice_block([], (1, 2)) == [(1, 2)]
```

```text
1  2  3  4  5  6  7  8  9  10
[-----------]
         [-----------------]
                  [--------]
```

The schedule is `(1, 4)`, then `(8, 10)`. The new block `(3, 9)` shares time with both. One stretch runs from the earliest start, `1`, through the latest end, `10`. The result is `[(1, 10)]`.

`(1, 2)` and `(5, 6)`, plus a new `(9, 10)`, share nothing. The new block starts after both gaps. The result is `[(1, 2), (5, 6), (9, 10)]`.

`[]` plus `(1, 2)` returns `[(1, 2)]`.

```text
1  2  3  4  5
[--]
   [-----]
         [-----]
```

`(1, 2)` and `(4, 5)`, plus a new `(2, 4)`, share endpoint `2` and endpoint `4`. The result is `[(1, 5)]`.

`(3, 4)` plus a new `(1, 2)` does not share a time. The result is `[(1, 2), (3, 4)]`. The new block is first because its start is earlier. It is not merged across the gap from `2` to `3`.

`splice_block([(1, 2)], (4, 5))` returns a new list. The list you passed is still `[(1, 2)]`.

`[(1, 0)]` with a new `(2, 3)` raises. The existing block ends before it starts.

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
