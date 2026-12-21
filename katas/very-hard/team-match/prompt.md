# Team match

`left` people and `right` tasks are joined by undirected edges `[person, task]`. Return the size of a maximum matching.
A person takes at most one task, and a task takes at most one person. Two people who can only do the same task contribute 1, not 2. An empty edge list contributes 0.

## Contract

```python
def team_match(left: int, right: int, edges: list[list[int]]) -> int:
```

```javascript
export function teamMatch(left, right, edges) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
team_match(3, 3, [[0, 1], [1, 0], [1, 1], [2, 2]]) == 3
team_match(2, 2, [[0, 0], [1, 0]]) == 1
team_match(1, 1, []) == 0
```

People 0 and 1 can both do task 0, and nobody can do task 1. Only one of them is matched. In the first sample, person 0 takes task 1, person 1 takes task 0, and person 2 takes task 2.

## Constraints

- Up to 100 people and 100 tasks.
- Edges are pairs of indexes in range. Duplicate edges do not raise the matching.
- Return the count, not the pairs.

## In the interview

A person who grabs the first free task can block someone else. What search gives that task back when a later person needs it?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 129
```
