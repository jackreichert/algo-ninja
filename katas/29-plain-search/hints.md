# Hints

## 1

A linear scan ignores the sort.

## 2

Keep an inclusive window. If the middle is too small, the target is to the right. If it is too large, the target is to the left.

## 3

Move the bound past the middle. Otherwise a two-element window can stop shrinking.
