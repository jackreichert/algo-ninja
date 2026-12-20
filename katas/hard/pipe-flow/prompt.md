# Pipe flow

Return the maximum total flow that can travel from `source` to `sink` through a network of one-way pipes.

## Contract

```python
def pipe_flow(towns: int, pipes: list[list[int]], source: int, sink: int) -> int:
```

```javascript
export function pipeFlow(towns, pipes, source, sink) {}
```

Towns are numbered `0` through `towns - 1`. A pipe `[from, to, amount]` can carry any flow from zero up to `amount` in that direction. Parallel pipes in the same direction contribute their combined capacity.

Flow can split or merge. At every town except the source and sink, total inflow must equal total outflow.

Return `0` when `source == sink` or no path connects the source to the sink.

Raise `ValueError` if `towns < 1`, any town ID (including `source` or `sink`) is out of range, a pipe is not a triple of integers, or a capacity is negative. Leave `pipes` unchanged.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
pipe_flow(4, [[0, 1, 5], [0, 2, 3], [1, 3, 4], [2, 3, 2]], 0, 3) == 6
pipe_flow(2, [[0, 1, 2]], 0, 1) == 2
pipe_flow(3, [], 1, 1) == 0
```

Four units can use `0-1-3`. Two more can use `0-2-3`. The pipe `0-1` still has room, and `1-3` does not.

## Constraints

- Up to a few dozen towns and a few hundred pipes.
- If you extend the flow along a path, choose one with the fewest edges.

## In the interview

In the first example, which single pipe could you enlarge to increase the total flow? How would you prove the new maximum?

For a discussion of problems such as set cover and tours, see [When to stop](../../../lessons/when-to-stop.md).

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 86
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
