# Hints

## 1

If the lengths differ by two or more, one insert or one delete cannot close the gap.

## 2

Walk both strings. The first pair that differs spends the edit. Same length means a replacement. Different length means you skip one character in the longer string.

## 3

The move is two pointers and one flag. A second mismatch returns false. Identical strings never raise the flag.
