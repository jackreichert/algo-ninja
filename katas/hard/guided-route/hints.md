# Hints

## 1

This is the cheapest-route search on a grid. The heap key adds an estimate of the cost still ahead.

## 2

The estimate is the Manhattan distance to the exit. Each step costs at least 1, so the estimate does not run above the true remaining cost.

## 3

Do not walk through walls, and do not step back onto the start. Return when the exit comes off the heap, not the first time a neighbor touches it.
