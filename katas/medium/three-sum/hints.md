# Hints

## 1

Three nested loops find every triplet. Sort first so duplicates sit together, then decide whether you still need three loops.

## 2

Fix the first value. The other two live in the suffix, and that suffix is sorted. Move the left end up when the sum is too small and the right end down when it is too large.

## 3

Skip a first value that equals the one before it. After you record a triplet, skip a left value that equals the previous left, and a right value that equals the next right.
