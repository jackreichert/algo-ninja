# Hints

## 1

The slow version is any of the quadratic sorts. Quick sort tries to split the work.

## 2

Choose the last value as the pivot. Walk the window and swap smaller values toward the left.

## 3

Put the pivot on the boundary. Sort the left side and the right side. Exclude the pivot from both sides. To limit stack depth, recurse on the smaller side and process the larger side in a loop.
