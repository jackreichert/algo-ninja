# Hints

## 1

A conflict is a shared time, and a shared endpoint is enough.

## 2

Sort a copy by start. Neighbors that do not overlap mean the whole set is free, because a later interval starts even further right.

## 3

Walk the sorted copy. If the next start is less than or equal to the previous end, return false. If you finish the walk, return true.
