# Hints

## 1

The answer is at least the heaviest weight, and at most the sum of every weight.

## 2

A candidate limit works when a left-to-right pack uses at most `parts` pieces. If the next weight would overflow the limit, start a new piece.

## 3

The move is binary search on the limit. A limit that fits lets you try a smaller one. A limit that needs too many pieces forces a larger one.
