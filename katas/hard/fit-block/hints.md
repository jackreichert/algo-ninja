# Hints

## 1

Sort by width ascending. When widths tie, put the taller envelope first, so a later equal width has a smaller height and cannot extend a strict run.

## 2

A legal chain is then a strictly increasing run of heights. Width order is already strict, except for the ties you deliberately reversed.

## 3

The move is the patience pile for a longest increasing subsequence on those heights. The number of piles is the chain length.
