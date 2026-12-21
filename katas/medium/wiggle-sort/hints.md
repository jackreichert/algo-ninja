# Hints

## 1

Sort a copy. Any wiggle of the original order is not specific enough.

## 2

The cut is `(n + 1) // 2`. The left piece is the small half, and it is the longer one when `n` is odd.

## 3

Reverse both halves. Walk the reversed small half onto indexes `0, 2, 4, ...` and the reversed large half onto `1, 3, 5, ...`.
