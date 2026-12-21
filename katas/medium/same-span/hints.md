# Hints

## 1

At each index, count how many characters match the front of the text before one differs.

## 2

A match you already computed inside a copied region can be copied forward, then extended one character at a time.

## 3

The move is the prefix-span table, often called the Z array. Keep the rightmost copied segment so later indexes start from a known length instead of from zero.
