# Hints

## 1

Group tickets by departure. Sort each departure's destinations so the smallest code is tried first.

## 2

Walk by always taking the smallest remaining destination. When an airport has no tickets left, it belongs at the end of the route built so far, not at the front.

## 3

The move is Hierholzer's Euler walk. Append an airport after its side trips return, then reverse the list.
