# Hints

## 1

Count flights, not just city names. At most `stops` intermediate cities means at most `stops + 1` flights.

## 2

A path that becomes legal only on a later hop must not be used in the same round that discovered its first hop.

## 3

Relax every flight once per allowed flight, reading distances from the previous round only. That is Bellman-Ford layered by hops. Unreachable stays `None`.
