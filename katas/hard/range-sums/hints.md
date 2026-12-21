# Hints

## 1

A sum from `left` through `right` is a prefix through `right` minus a prefix before `left`.

## 2

Build a binary indexed tree from a copy of `values`. Also remember the current value at each index.

## 3

On `set`, add `new - old` into the tree and store `new`. On `sum`, subtract the two prefixes and append that result.
