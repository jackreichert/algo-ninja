# Hints

## 1

Work on a copy. Pick a pivot and group smaller values to its left and larger values to its right.

## 2

If the target rank sits inside the pivot's group, you are done. If it sits left or right, search only that side.

## 3

The move is selection by partition. The side you discard does not need to be sorted.
