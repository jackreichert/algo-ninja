# Hints

## 1

A nested product is correct. Dividing the total by the current value breaks on zero, and it is banned.

## 2

The answer at an index is everything to the left times everything to the right.

## 3

Write left products first. Then multiply right products on a backward pass. Update the running product from the input, after you have used it.
