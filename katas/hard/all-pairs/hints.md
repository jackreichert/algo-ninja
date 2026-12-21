# Hints

## 1

Copy the grid first. `None` means you do not know a path yet, and it is not the number 0.

## 2

A path may visit another city in the middle. Try every middle only after the paths into and out of shorter sets of middles are known.

## 3

The move is Floyd-Warshall. For each middle city, improve every pair that can reach that middle and leave it.
