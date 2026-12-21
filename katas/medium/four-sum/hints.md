# Hints

## 1

Sort a copy. Equal values then sit together, and every quadruplet you emit is already in ascending order.

## 2

Fix the first value and the second value. The remaining two are a pair that must add to what is left of the target. Skip a fixed value when it repeats the previous one.

## 3

The move is two pointers on the sorted tail. When the pair matches, step both ends inward past duplicates.
