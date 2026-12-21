# Minimum heap

Build an empty binary min-heap of integers. The smallest value sits at the root. Every parent is less than or equal to each of its children.

## What is stored

Each value lives in a node. A node has at most two children, a left child and a right child. Either child may be missing.

The tree is packed. Every level is full except possibly the last, and the last level fills from the left. There are no holes between stored values.

The list stores that tree in level order, starting at index 0. Index 0 is the root. The next entries are the next level, left to right. A parent appears before either of its children. The list length is the number of stored values. A missing child is not written as an empty placeholder.

```text
        0
       / \
      2   1
     / \
    4   3

index: 0 1 2 3 4
value: 0 2 1 4 3
```

This list order is not the order values come out. `2` is stored before `1`. `1` is still the smaller child.

The heap rule is about parents and children, not about the two children of one parent. The left child does not have to be smaller than the right child. Either child may hold the smaller of those two.

The root is the smallest stored value. It is the first list entry. `peek` returns it and leaves the list alone. `pop` removes one occurrence of that smallest value and returns it. The remaining values are still a heap: packed to the left, parent still less than or equal to each child, smallest still at index 0.

`push` stores one more occurrence. Duplicates are allowed. `size` counts every stored value, including duplicates. Two equal smallest values may come out in either order. `pop` returns one of them and leaves the other stored.

A negative value is smaller than a positive one. `-2` comes out before `3`.

An empty heap has `size` `0` and no root. `pop` and `peek` raise `ValueError` in Python or throw `Error` in JavaScript.

The tests read `solution.py` and reject `heapq`, `sorted(`, and `.sort(`. The tests read `solution.js` and reject `.sort(` and `.toSorted(`.

## Contract

```python
class MinHeap:
    def push(self, value: int) -> None: ...
    def pop(self) -> int: ...
    def peek(self) -> int: ...
    def size(self) -> int: ...
```

```javascript
export class MinHeap {
  push(value) {}
  pop() {}
  peek() {}
  size() {}
}
```

## Examples

Push `5`, then `1`, then `4`. `peek` returns `1`. `size` is still `3`. `pop` returns `1`, then `4`, then `5`. `size` is `0`. The tests do not ask for one particular layout among the layouts that keep the parent rule.

A new heap has `size` `0`. `pop` raises. `peek` raises. Push `4`. `peek` returns `4`. `pop` returns `4`. `pop` raises again.

Push `5, 1, 4, 2, 8, 0, 3, 1, 9, 7`. `peek` returns `0`. The pops return `0, 1, 1, 2, 3, 4, 5, 7, 8, 9`. The two `1`s are equal, so either may come first. Both come out before `2`.

Then push `3`, push `2`, push `1`. `pop` returns `1`. Push `0`. The next pops return `0`, then `2`, then `3`.

Push `3`, then `1`. `pop` returns `1`, leaving `3`. Push `-2`, then `-2` again. `pop` returns `-2`. `peek` returns `-2`. `size` is `2`. `pop` returns `-2`. `pop` returns `3`.

## Constraints

- Each `push` and `pop` is O(log n). `peek` and `size` are O(1).
- Duplicate values are allowed.

## In the interview

Suppose each item has a unique ID and an integer priority. How would you support changing the priority of one specific item when several items share its old priority?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 13
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
