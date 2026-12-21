# Hints

## 1

If the start is blocked, stop immediately. No later addition can invent a path that never began.

## 2

An open cell still adds the ways from above and from the left. A blocked cell stays at 0, so neighbors cannot arrive through it.

## 3

The move is the same addition table as path count, with blocked cells forced to zero before anyone reads them.
