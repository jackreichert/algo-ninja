# Hints

## 1

The best slice ending here is either the value itself or that value times a slice that ended one step earlier.

## 2

A negative multiplier swaps the largest and smallest products. Keep both.

## 3

At each index, the new high is the max of the value, high times value, and low times value. The new low is the min of those three. The answer is the best high you ever see.
