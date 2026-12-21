# Hints

## 1

From the end, a digit other than 0 can always stand alone if the suffix after it has ways.

## 2

A two-digit chunk is legal only when the number is from 10 through 26. `27` is not a letter. `06` is not either.

## 3

The move is a suffix count. `ways[i]` adds the one-digit choice and, when the pair is legal, the two-digit choice. A 0 writes nothing.
