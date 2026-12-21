# Hints

## 1

The neighbors of a balloon depend on which balloons you have already removed. Choosing the last balloon in a span freezes its neighbors.

## 2

Put a wall of score 1 on each end. For an open span between two walls, try every balloon as the last one burst inside that span.

## 3

The move is a span table. The score of bursting `k` last between `left` and `right` is `scores[left] * scores[k] * scores[right]`, plus the best totals of the two smaller spans.
