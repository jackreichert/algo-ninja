# Hints

## 1

The open cells are a graph. Four directions are the edges. Walls are missing nodes.

## 2

A queue finds the shortest walk when every edge costs one. A stack does not.

## 3

Mark a cell when you put it on the queue. The first time the exit is reached, return that step count. If the queue empties, there is no path.
