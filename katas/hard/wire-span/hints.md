# Hints

## 1

A connecting set with no cycle has one fewer wire than there are points.

## 2

The candidate roads are every pair, priced by Manhattan distance. Sort those prices.

## 3

The move is a minimum spanning tree. Add the next cheapest wire that joins two points not already connected.
