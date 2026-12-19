# Pipe flow

Pipes run one way and each one carries up to some amount. Water enters at `source` and leaves at `sink`. Return the most water you can push through, without sending more down a pipe than it can carry.

## Contract

```python
def pipe_flow(towns: int, pipes: list[list[int]], source: int, sink: int) -> int:
```

```javascript
export function pipeFlow(towns, pipes, source, sink) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Towns are numbered `0` through `towns - 1`. Each pipe is `[from, to, amount]`. Two pipes with the same ends add their amounts.

`source == sink` returns 0. No path from source to sink returns 0. A negative amount raises `ValueError`.

`towns < 1`, a town id out of range, or a pipe that is not three integers raises `ValueError`.

Do not change `pipes`.

## Examples

```python
pipe_flow(4, [[0, 1, 5], [0, 2, 3], [1, 3, 4], [2, 3, 2]], 0, 3) == 6
pipe_flow(2, [[0, 1, 2]], 0, 1) == 2
pipe_flow(3, [], 1, 1) == 0
```

Four units can use `0-1-3`. Two more can use `0-2-3`. The pipe `0-1` still has room, and `1-3` does not.

## Constraints

- Up to a few dozen towns and a few hundred pipes.
- Each search for a path is a breadth-first walk on the residual pipes.

## In the interview

You pushed water down a pipe and a later path wants to undo that push. What did you store so the undo is just another pipe? When the question is set cover or a tour of every town, stop. That limit is [When to stop](../../../lessons/when-to-stop.md).

```bash
uv run dojo test 86
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
