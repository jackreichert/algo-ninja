# Hints

## 1

A star can match nothing, so the pattern can move ahead while the text stays put. It can also swallow the current character and stay on the same star.

## 2

Build a table whose rows are prefixes of the text and whose columns are prefixes of the pattern. The empty pattern matches only the empty text. A prefix of only stars matches the empty text.

## 3

The move is a boolean table. A letter or `?` copies the diagonal when it fits. A star is true when the cell to the left is true (empty run) or the cell above is true (one more character).
