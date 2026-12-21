# Hints

## 1

Inside one leap you may land anywhere up to the farthest index that leap can see. You do not pay a new leap for every index inside that window.

## 2

Track the end of the current leap and the farthest index any index inside this window can reach.

## 3

The move is a greedy window. When the scan hits the end of the current leap, count one leap and extend the window to that farthest index.
