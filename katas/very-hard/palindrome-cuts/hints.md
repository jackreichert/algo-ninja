# Hints

## 1

Know which slices are palindromes before you start cutting. A slice of one letter is one. A longer slice matches its ends and the inside.

## 2

If the whole prefix is a palindrome, that prefix needs 0 cuts.

## 3

The move is a cut row. When the slice from `start` through `end` is a palindrome, the candidate is the cuts of the prefix before `start`, plus one.
