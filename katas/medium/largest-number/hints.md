# Hints

## 1

Turn the integers into strings. The result is a concatenation, not a sum.

## 2

Sort so that `a` comes before `b` when `a + b` is lexicographically larger than `b + a`.

## 3

Join the sorted strings. If the first character is `0`, every value was zero, so return `"0"`.
