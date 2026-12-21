# Hints

## 1

With one egg, every strategy is a walk up the building. The worst case is one drop per floor.

## 2

Suppose you are allowed `t` trials and `e` eggs. The first drop uses one trial. If it breaks you have `e - 1` eggs and `t - 1` trials below. If it survives you have `e` eggs and `t - 1` trials above. Add the floor you just dropped from.

## 3

The move is to grow, trial by trial, how many floors each egg count can cover. Stop at the first trial count whose cover for the given eggs is at least the building.
