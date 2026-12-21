# Hints

## 1

Sort a copy so equal values sit together and every subset you build is already ordered.

## 2

Decide left to right. You may take the next value and continue, or you may skip it.

## 3

The move is backtracking with a duplicate skip. After you skip a value, skip the following copies at that same depth so they do not start a second identical subset.
