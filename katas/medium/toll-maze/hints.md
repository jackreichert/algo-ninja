# Hints

## 1

The start cost is the start cell itself. From there, entering a neighbor adds that neighbor's cell.

## 2

A zero cell does not raise the cost. Explore it before cells that add 1.

## 3

The move is a 0-1 walk. Push a zero step to the front of the queue and a one step to the back. The first time you reach the end is the minimum cost.
