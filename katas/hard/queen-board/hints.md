# Hints

## 1

Put one queen in each row. The row is then never the thing you check.

## 2

A column is used or it is not. The two diagonals are the differences `row - col` and the sums `row + col`.

## 3

The move is backtracking. Place a queen in the next row in a free column, mark the column and both diagonals, and count the times you fill every row.
