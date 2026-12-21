# Link copy

Each node is `[value, random_index]`. `random_index` is an index into the same list, or `None`. Return a deep copy of that shape.
The copy stores the same values and the same indexes. It does not share the outer list or any inner list with the input. Changing `nodes[0][0]` after the copy does not change the copy. An empty list copies to an empty list.

## Contract

```python
def link_copy(nodes: list[list[int | None]]) -> list[list[int | None]]:
```

```javascript
export function linkCopy(nodes) {}
```

Write `solution.py` and `solution.js`. In JavaScript, use `null` for `None`.

## Examples

```python
link_copy([[7, None], [13, 0], [11, 4], [10, 2], [1, 0]]) == [
    [7, None],
    [13, 0],
    [11, 4],
    [10, 2],
    [1, 0],
]
link_copy([]) == []
```

The random field is an index, not a nested node. The copy keeps those indexes. What makes it a deep copy is that each pair is a new list, so a later write into the input stays in the input.

## Constraints

- Up to a few thousand nodes.
- `random_index` is `None` or an index of this list, including the node's own index.
- Do not reuse an inner list from the input.

## In the interview

The random field is already an index. Why is a new list of new pairs enough, and what would be wrong with appending the input's inner lists?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 130
```
