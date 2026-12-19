# Hints

## 1

A row is every node at the same distance from the root.

## 2

Keep the current row in a list. The next row is the children of that list, left then right.

## 3

An empty tree has no rows. Keep children separate from the current row. If you use a queue, record its length before removing the first node of each row.
