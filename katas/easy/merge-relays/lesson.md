# Lesson: Merge relays

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Merging two sorted chains builds one chain in nondecreasing order by rewiring the original nodes.

Each input is a singly linked list already in ascending order. The result contains every original node once, with its value unchanged and with the order inside each input preserved. On equal values, the left node comes first. If one head is nothing, the result is the other head. If both are nothing, the result is nothing. The inputs share no nodes, and both chains are finite.

## Why it matters

A fresh node for each chosen value copies the numbers and breaks the contract. The result may contain only the original nodes, and extra memory stays constant. Copying into an array, sorting, and rebuilding a chain spends memory and ignores the given order.

Each input is already sorted. A merge that uses that fact looks at each node once. A fresh sort of the combination does more work and still has to return to nodes.

## How it is used

Merge sort on linked lists uses this rewiring as its combine step. Two sorted runs of an external sort merge the same way when each run is a chain. Two event logs ordered by time become one log by always taking the earlier head. Equal times prefer the left log.

## On this kata

Keep a position on each remainder. While both are non-empty, take the smaller head. On a tie, take the left node. Rewire the taken node so it follows the merged prefix, and advance the remainder that supplied it. The first node taken is the head of the result.

If one remainder runs out, attach the other remainder as it stands. It is already sorted and already linked.

The merged prefix is in nondecreasing order and holds each chosen node once. Both remainders stay sorted. The next node is the smaller head, with the left head winning a tie.

Left 1, 3, 5 beside right 2, 2, 4 takes the left 1, then a right 2, then the other right 2, then the left 3, then the right 4, then the left 5. The chain reads 1, 2, 2, 3, 4, 5, using those same nodes.

Left 1, 2 beside right 1, 3 starts with equal values, so the left 1 comes before the right 1. Then 2 precedes 3. The chain reads left 1, right 1, 2, 3.

Each node is taken once. The pass is linear, and the extra storage is a handful of positions.

## Check

The left chain is 1, then 2. The right chain is 1, then 3. The first values are equal. Which chain supplies the head of the result?

[The drill](../../../lessons/the-drill.md)
