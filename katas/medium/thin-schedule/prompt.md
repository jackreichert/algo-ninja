# Thin schedule

Return how many blocks you must remove so that no two remaining blocks share a time. Remove as few as possible.

## What a conflict is

A block is a pair of integers, `(start, end)` in Python or `[start, end]` in JavaScript. It covers every integer time from `start` through `end`, including both ends. A block may start and end at the same time. That block covers that one time and no other.

Two blocks conflict when some integer is in both. Sharing an endpoint counts. `(1, 2)` and `(2, 3)` conflict at time `2`. A gap does not conflict. `(1, 2)` and `(3, 4)` share no time. Time `2` and time `3` are different.

A block inside another conflicts with the outer block. It may still be compatible with a third block that sits in a different part of the outer span.

You remove whole blocks only. You cannot shorten a block so that it stops before a shared endpoint. A block that stays keeps both its start and its end.

The number you return is how many blocks go, not how many stay, and not the list of survivors. If several choices remove the same number, return that number. The tests do not ask which blocks you picked.

A schedule that already has no conflict needs `0` removals. An empty schedule needs `0`. You do not have to remove a block just because other blocks exist somewhere else.

The schedule may arrive in any order. Order does not change who shares time with whom.

`end < start` is not a block. Raise `ValueError` in Python or throw `Error` in JavaScript.

## Contract

```python
def thin_schedule(blocks: list[tuple[int, int]]) -> int:
```

```javascript
export function thinSchedule(blocks) {}
```

Return the minimum number of blocks removed.

## Examples

```python
thin_schedule([(1, 4), (2, 3), (4, 6)]) == 1
thin_schedule([(1, 2), (2, 3)]) == 1
thin_schedule([(1, 2), (3, 4)]) == 0
```

```text
1  2  3  4  5  6
[-----------]
   [---]
         [-----]
```

`(1, 4)` shares time with `(2, 3)`, and it shares time `4` with `(4, 6)`. `(2, 3)` and `(4, 6)` do not share a time. Time `3` is not time `4`. Removing `(1, 4)` leaves two compatible blocks. Removing `(2, 3)` instead still leaves `(1, 4)` sharing `4` with `(4, 6)`. Removing `(4, 6)` still leaves `(1, 4)` overlapping `(2, 3)`. The minimum is `1`, not `0` and not `2`.

`(1, 2)` and `(2, 3)` share the endpoint `2`. One of them must go. The result is `1`.

`(1, 2)` and `(3, 4)` share nothing. The result is `0`.

`[]` returns `0`.

`[(5, 6), (1, 2), (2, 3)]` is the touching pair plus a later block. `(5, 6)` shares nothing with either of the others. There is a gap after `3`. The touching pair still costs one removal. The result is `1`.

```text
1  2  3  4  5  6  7  8  9  10
[----------------------------]
   [---]
         [---]
```

`(1, 10)` conflicts with both `(2, 3)` and `(4, 5)`. Those two inner blocks do not conflict with each other. Time `3` and time `4` are different. Removing the outer block leaves both inner blocks. Removing only one inner block still leaves the outer block in conflict with the other. The minimum is `1`.

`(2, 1)` raises. The end is before the start.

## Constraints

- Leave the input data unchanged.
- `0 <= len(blocks) <= 10_000`
- Aim for O(n log n) time and O(1) extra memory beyond any space used for sorting.

## In the interview

Suppose each block has a cancellation fee. Would minimizing the number of removals also minimize the total fee? Justify your answer with a schedule.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 21
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
