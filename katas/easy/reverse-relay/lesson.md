# Lesson: Reverse relay

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A singly linked list is a chain of nodes. Each node holds a value and one link, to the next node or to nothing.

Reversing the relay turns every link around. The old tail becomes the head, and the old head points at nothing. The nodes stay the original nodes, and the values stay put. No new node is allocated. An empty chain stays empty. A one-node chain stays that same node.

## Why it matters

Copying the values into a fresh chain uses extra nodes proportional to the length. The contract forbids that copy. Extra memory stays constant, and the result is built from the nodes you were given.

An array can reverse by swapping its two ends toward the middle. A node in this chain does not point at its predecessor, so a node cannot find the place its reversed link should go. The walk has to remember the predecessor before it follows the old link.

## How it is used

A playlist stored as a chain reverses play order by turning the links around. A memory allocator reverses a run of free blocks without copying the blocks. A polynomial stored from the low power toward the high power is reversed when a routine wants the opposite order. The nodes are the data. The links are what change.

## On this kata

The previous node is the head of the reversed prefix. It starts as nothing. The current node is the first untouched node. It starts at the old head.

The previous node heads a prefix whose links already point backward. The current node heads a suffix whose links are still original. Every node is in one of those two pieces.

Remember the node after the current node. Point the current node at the previous node. Then the previous node becomes the current node, and the current node becomes the node you remembered. Stop when the current node is nothing. The previous node is the new head.

Walk 1, then 2, then 3. After the first step, 1 points at nothing and the current node holds 2. After the second step, 2 points at 1 and the current node holds 3. After the third step, 3 points at 2 and the current node is nothing. Return the node holding 3. The chain reads 3, then 2, then 1, then nothing.

An empty input returns nothing. A single node is pointed at nothing and returned as itself.

Each node is visited once. The time is linear. The three positions are the only extra memory. The input has no cycle, so the walk reaches the end.

## Check

The chain 1, then 2, then 3 is reversed. Which value does the node that holds 2 point to afterward?

[The drill](../../../lessons/the-drill.md)
