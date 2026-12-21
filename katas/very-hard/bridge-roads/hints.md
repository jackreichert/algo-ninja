# Hints

## 1

A depth walk numbers towns in the order they are first reached. Also remember the smallest number reachable from each town without using the edge you arrived on.

## 2

A parallel edge is another way back. Do not treat the second copy as the parent edge.

## 3

The move is a bridge walk. An edge is a bridge when the far side cannot reach back to the arrival time of the near side, or earlier. Sort the pairs at the end.
