# Hints

## 1

A node holds a value and the next node. The list holds the first node.

## 2

Remember the last node too. `append` links that node to a new one and moves the mark. `prepend` builds a node whose next is the old first node, then moves the first-node mark.

## 3

`delete` walks until the value matches and rewires the node before it. The first node has no node before it, so the first-node mark moves. If the match was the last node, the last-node mark moves. No match returns false.
