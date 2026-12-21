# Hints

## 1

Walk the tree one row at a time. Queue the left child before the right child so the row stays left to right.

## 2

The side view is the last value in that row. Do not assume it is a right child.

## 3

The move is a breadth-first walk. Append the row's final value, then build the next row from the children. An empty tree is an empty list.
