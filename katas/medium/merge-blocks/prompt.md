# Merge blocks

Combine periods of coverage that overlap or share an endpoint. Periods that only touch through a chain still become one stretch.

## What a block is

A block is a pair of integers, `(start, end)` in Python or `[start, end]` in JavaScript. It covers every integer time from `start` through `end`, including both ends. A block may start and end at the same time. That block covers that one time and no other.

Two blocks share time when some integer is in both. Sharing an endpoint counts. `(1, 4)` and `(4, 5)` share time `4`. They do not need to overlap in the middle.

A gap does not share time. `(1, 4)` and `(5, 6)` leave time `5` only in the second block and time `4` only in the first. They stay two blocks. `(1, 2)` and `(5, 6)` stay two blocks for the same reason.

One block sitting inside another shares time with it. The covered stretch is the outer one. The inner block does not stay as its own result.

A chain counts even when the first and last blocks do not touch each other. If A shares time with B, and B shares time with C, then A, B, and C are one stretch.

The input may arrive in any order. The result does not keep that order.

Each result block is one continuous stretch. Its start is the earliest start among the blocks in the stretch. Its end is the latest end among them. The result lists those stretches by increasing start. It is not numeric order of the ends, and it is not the input order.

No blocks means no coverage. Return `[]`.

`end < start` is not a block. Raise `ValueError` in Python or throw `Error` in JavaScript. One bad block is enough, even when another block in the same list is valid.

Starts and ends may be negative. A negative time is just an earlier time. The same sharing rules apply.

## Contract

```python
def merge_blocks(blocks: list[tuple[int, int]]) -> list[tuple[int, int]]:
```

```javascript
export function mergeBlocks(blocks) {}
```

Return the merged blocks. Return `[]` when `blocks` is empty.

## Examples

```python
merge_blocks([(1, 3), (2, 6), (8, 10), (15, 18)]) == [(1, 6), (8, 10), (15, 18)]
merge_blocks([(1, 4), (4, 5)]) == [(1, 5)]
merge_blocks([(1, 4), (0, 4)]) == [(0, 4)]
merge_blocks([]) == []
```

```text
time: 1  2  3  4  5  6     8  9  10          15 16 17 18
      [-----]
         [--------]
                        [------]
                                          [------------]
```

`(1, 3)` and `(2, 6)` share times `2` and `3`, so they become `(1, 6)`. `(8, 10)` does not touch `6`. `(15, 18)` does not touch `10`. The result is `[(1, 6), (8, 10), (15, 18)]`.

`(1, 4)` and `(4, 5)` share time `4`. The result is `[(1, 5)]`. `(1, 4)` and `(5, 6)` stay separate.

`(1, 4)` and `(0, 4)` cover the same times through `4`, and the earlier start is `0`. The result is `[(0, 4)]`.

`[]` returns `[]`.

`[(8, 10), (1, 3), (2, 6)]` is the first picture, out of order. The result is still `[(1, 6), (8, 10)]`.

```text
1 .......................................... 10
[--------------------------------------------]
   [---]
         [-----]
```

`(1, 10)`, `(2, 3)`, and `(4, 6)` become `[(1, 10)]`. The inner blocks are not separate results.

`[(5, 6), (1, 2)]` returns `[(1, 2), (5, 6)]`. The result is ordered by start, not by input position.

`(1, 1)` and `(1, 1)` both cover time `1`. The result is `[(1, 1)]`.

`(-3, -1)` and `(-2, 4)` share `-2` and `-1`. Together with a separate `(10, 10)`, the result is `[(-3, 4), (10, 10)]`. Time `4` and time `10` do not touch.

```text
1  2  3  4  5  6
[--]
   [-----]
      [*]
         [-----]
```

`(1, 2)`, `(2, 4)`, `(4, 4)`, and `(4, 6)` connect at the shared endpoints. The result is `[(1, 6)]`. The point block does not have to touch `(1, 2)` itself.

`(2, 1)` raises. `[(0, 2), (5, 4)]` raises because `(5, 4)` ends before it starts.

## Constraints

- Leave the input data unchanged.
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
