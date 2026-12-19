# Hints

## 1

The cost of two empty prefixes is 0. The cost of a non-empty prefix against an empty one is the length.

## 2

If the current characters match, the cost is the cost of the prefixes before them.

## 3

If they differ, the cost is one plus the cheapest of a deletion, an insertion, or a replacement.
