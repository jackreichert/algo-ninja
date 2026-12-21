# Hints

## 1

Keep a half-open window of indexes that might still hold the first large enough value.

## 2

If the middle value is smaller than the target, every index at or left of the middle is too small. Move the left edge past the middle.

## 3

The move is a lower-bound binary search. When the window closes, the left edge is the first index whose value is at least the target, or the length.
