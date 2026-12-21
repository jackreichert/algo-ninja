# Hints

## 1

A longer slice of positive numbers only adds more to the sum. Once a window is large enough, try to drop values from its left.

## 2

Move the right end one value at a time and add it. While the sum is at least the target, remember the length and subtract the left value.

## 3

The move is a sliding window. The answer is the smallest length you recorded, or 0 if the sum never reached the target.
