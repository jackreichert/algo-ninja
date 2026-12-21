# Pipe flow

Return the most flow that can travel from `source` to `sink` through one-way pipes.

## What the pipes can carry

Towns are numbered `0` through `towns - 1`. A pipe is three integers, `[from, to, amount]`. `amount` is the most that pipe can carry, from `from` toward `to`. You may send any amount from zero up to that limit. You do not have to use the pipe.

`source` is the town where flow enters the network. `sink` is the town where flow leaves. Flow may split at a town and send part of itself down each outgoing pipe. Flow may merge when two pipes arrive at the same town.

At every town except the source and the sink, the flow that arrives must equal the flow that leaves. A middle town does not keep flow, and it does not create any.

Two pipes with the same direction add their amounts. A pipe in the opposite direction is a different pipe. It does not add to the first one.

The number you return is the largest total that can leave the source and arrive at the sink under those rules. That total is the same at both ends.

## Contract

```python
def pipe_flow(towns: int, pipes: list[list[int]], source: int, sink: int) -> int:
```

```javascript
export function pipeFlow(towns, pipes, source, sink) {}
```

Return `0` when `source == sink`. No flow needs to travel. Return `0` when no chain of pipes leads from the source to the sink.

Raise `ValueError` when `towns < 1`. Raise it when `source`, `sink`, or any town on a pipe is outside `0` through `towns - 1`. Raise it when a pipe is not three integers, or when an amount is negative. Zero is a legal amount. It carries nothing.

Leave `pipes` unchanged.

In JavaScript, throw `Error` for `ValueError`.

## Examples

Towns are in parentheses. The number on an arrow is the amount that pipe can carry.

```text
(0) --5--> (1) --4--> (3)
(0) --3--> (2) --2--> (3)
```

```python
pipe_flow(4, [[0, 1, 5], [0, 2, 3], [1, 3, 4], [2, 3, 2]], 0, 3) == 6
pipe_flow(2, [[0, 1, 2]], 0, 1) == 2
pipe_flow(3, [], 1, 1) == 0
pipe_flow(2, [], 0, 1) == 0
pipe_flow(2, [[0, 1, 2], [0, 1, 3]], 0, 1) == 5
```

Send 4 along `0-1-3`. The pipe from `1` to `3` can carry 4, so the pipe from `0` to `1` cannot usefully send its fifth unit. Send 2 more along `0-2-3`. The pipe from `2` to `3` can carry only 2. The total is 6.

Two pipes from `0` to `1`, with amounts 2 and 3, can carry 5 together.

```text
(0) --2--> (1) --3--> (3) --4--> (5)
(0) --3--> (4) --5--> (2) --2--> (5)
(1) --4--> (2)
```

Town 5 is drawn twice. It is one sink.

```python
pipe_flow(
    6,
    [[0, 1, 2], [0, 4, 3], [1, 2, 4], [1, 3, 3], [2, 5, 2], [3, 5, 4], [4, 2, 5]],
    0,
    5,
) == 4
```

One legal sending moves 2 along `0-1-3-5` and 2 along `0-4-2-5`. Each middle town forwards everything it receives. The total is 4.

The pipes into the sink could carry 6, and the pipes out of the source could carry 5. The towns in between cannot feed the sink that much. Town `1` receives at most 2, and it is the only town that feeds town `3`, so town `3` can forward at most 2. Town `2` can forward at most 2 into the sink. Those two deliveries make 4.

`pipe_flow(2, [[0, 1, -1]], 0, 1)` raises. `pipe_flow(0, [], 0, 0)` raises.

## Constraints

- Up to a few dozen towns and a few hundred pipes.
- If you add more flow along a path from the source to the sink, choose a path with the fewest pipes.

## In the interview

In the first example, which single pipe could you enlarge to increase the total flow? How would you prove the new maximum?

For a discussion of problems such as set cover and tours, see [When to stop](../../../lessons/when-to-stop.md).

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 86
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
