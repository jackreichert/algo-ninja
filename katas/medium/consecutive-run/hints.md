# Hints

## 1

A set answers whether a value exists, without caring where it sat in the list.

## 2

A duplicate is already in the set, so it cannot add a new length.

## 3

Start counting only when `value - 1` is missing. Walk `value + 1`, `value + 2`, and so on, and keep the longest walk.
