# Hints

## 1

The minimum is the only value that is smaller than the value before it, unless the list was not rotated.

## 2

Look at the middle and the right end. If the middle is larger than the right end, the minimum sits strictly to the right of the middle.

## 3

The move is a binary search on the rotation point. When the middle is smaller than the right end, the minimum is at the middle or to its left.
