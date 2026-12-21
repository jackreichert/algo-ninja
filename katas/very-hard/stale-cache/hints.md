# Hints

## 1

Count uses per key. Keep keys of the same count in the order their count last changed.

## 2

A hit or a replacement moves the key from its old count to the next count, at the recent end of that group.

## 3

The move is a frequency map plus an ordered bucket per count. Evict the oldest key in the lowest nonempty bucket. A new key starts at count 1.
