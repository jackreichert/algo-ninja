# Hints

## 1

Sort a copy first. Dictionary order follows the numbers, not the order the caller handed you.

## 2

Once equal values are neighbors, a choice that matches the previous value is useful only when that previous copy is already in the arrangement.

## 3

Build each arrangement by backtracking. Mark an index used, append the value, and clear the mark on the way back.
