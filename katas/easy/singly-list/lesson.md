# Lesson: Singly list

This lesson explains the idea. It does not show the moves that pass the tests.

## What it is

A singly linked list is a chain of nodes in which each node stores a value and one link to the next node. The link is called next. The last node's link leads nowhere. The list remembers the first node and the last node. An empty list has neither.

The order of the values is the order you meet by following next, starting at the first node. Append adds a node after the last node, and that new node becomes last. Prepend adds a node before the first node, and that new node becomes first. Delete removes only the first node whose value matches, and it returns true. If no node matches, delete returns false and the chain stays as it was. Reading the list yields the values from first to last, or an empty result when the chain is empty.

A node has one successor. There is no link back to the previous node. A walk that has gone past a node cannot step backward along the chain.

## Why it matters

An array stores values in one contiguous block. Inserting at the front of that block slides every later value one place over. The slide takes time that grows with the length. Append and prepend on this list are required to be constant time. The list already remembers both ends, so a new node can join either end without moving the nodes already stored. Nodes in the middle keep the successors they had.

The remaining cost is the walk. Delete finds the first matching value by following next from the first node. The ordered reading follows the same links. Both take time linear in the number of nodes. A second link, back toward the previous node, would make a backward step cheap. This list stores one direction. The remembered ends are what keep append and prepend cheap.

## How it is used

A play queue can be a chain of tracks. The next track is the next node. Adding a track at the end, or inserting one at the front, touches an end the list already remembers.

A free list in an allocator links blocks that need not sit next to each other in memory. The next free block is a link. It is not a neighboring address.

A cons list in a language runtime is this chain. The head is the first value. The rest of the list is the node reached by one link.

## On this kata

The list starts empty and holds integers. Append 1, then append 2, then prepend 0. The values in order are 0, 1, 2. Delete of 1 returns true and leaves 0, then 2. Delete of 9 returns false and leaves 0, then 2.

Append and prepend are constant time because both ends are remembered. Delete and the ordered reading walk the chain, so they are linear in the number of nodes. Each node stores a value and a next link.

## Check

After append 1, append 2, and prepend 0, which value is in the first node, and which value is in the last node?

[The drill](../../../lessons/the-drill.md)
