# Hints

## 1

Sort a copy by `x`, then by `y`. The hull is a lower chain from left to right and an upper chain back.

## 2

The cross product of `(b - a)` and `(c - a)` is positive on a left turn. Zero is a straight line.

## 3

While the last two hull points and the new point are not a strict left turn, pop the middle point. Build the lower chain, then the upper chain. Rotate the result so the first point is the lowest, then the leftmost.
