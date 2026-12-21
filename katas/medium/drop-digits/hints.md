# Hints

## 1

Build the answer from the left. While you still owe removals, a digit that is bigger than the one you are about to append is a peak you should delete.

## 2

If the string rises the whole way, the peaks are at the end. Spend the remaining removals on the tail.

## 3

The move is a nondecreasing stack of digits. Strip leading zeros after the removals, and return `"0"` when that leaves nothing.
