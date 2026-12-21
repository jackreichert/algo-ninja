# Hints

## 1

The first row can only be reached from the left, so its cheapest cost is a running sum. The first column is a running sum downward.

## 2

Every other cell adds its own toll to the cheaper of the cell above and the cell to the left.

## 3

The move is a cost table filled from the start toward the finish. The bottom-right cell is the answer.
