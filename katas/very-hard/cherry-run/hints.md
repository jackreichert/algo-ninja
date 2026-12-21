# Hints

## 1

Both collectors step one row down on every move. Each may shift one column left, stay, or shift one column right, and neither may leave the grid.

## 2

If both land on the same cell, add that cell once. Cells they skip do not count. The best total for a row depends only on which two columns they occupy.

## 3

Keep the best total for every pair of columns on the current row. Each pair tries the nine moves onto the next row. Drop a move that leaves the grid. The answer is the best pair on the bottom row.
