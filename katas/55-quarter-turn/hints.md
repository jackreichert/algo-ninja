# Hints

## 1

A cell's new row is its old column.

## 2

A cell's new column is measured from the right: the old row, counted from the bottom.

## 3

Build a new grid. Destination `(row, col)` comes from `(size - 1 - col, row)`.
