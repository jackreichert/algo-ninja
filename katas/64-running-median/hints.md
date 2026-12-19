# Hints

## 1

The median is either the largest of the small half or the average of the two halves.

## 2

Keep the small half in a max-heap and the large half in a min-heap. Their sizes differ by at most one.

## 3

An equal value goes to the small half. Rebalance after every add so the small half is the one that may be longer.
