# Hints

## 1

A map finds a key. A map does not remember which key is oldest.

## 2

A doubly linked list can move a node to the front and drop the back without scanning. Sentinels remove the empty-end cases.

## 3

A read refreshes recency. An update of an existing key refreshes too, and it must not grow the cache.
