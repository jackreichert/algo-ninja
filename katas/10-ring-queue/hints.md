# Hints

## 1

Allocate the list once, at the capacity. Remember the head index and how many values are stored. The next write lands at (head + size) modulo capacity.

## 2

Enqueue returns false when the size already equals the capacity. Otherwise write the value, then add one to the size.

## 3

Dequeue reads the head, advances the head by one with a wrap, and subtracts one from the size. Front reads the head and leaves the size alone. An empty queue has nothing to read.
