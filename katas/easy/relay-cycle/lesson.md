# Lesson: Relay cycle

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A cycle in a singly linked list is a link that leads back to a node already reached from the head.

Following next, you stand again on a node you have already visited. A node that points at itself is a cycle of one. The function reports whether any such loop is reachable from the head, and it changes nothing. An empty head has no cycle. A chain that ends at nothing has no cycle.

The comparison is between nodes. Two different nodes may store the same number. Two nodes that both hold 1, with the second pointing at nothing, do not form a cycle.

## Why it matters

A set of visited nodes answers the question and uses memory proportional to the length. The contract asks for constant extra memory and linear time.

Stopping after a fixed number of steps is not a repair. A long chain with no cycle would look circular, and a late cycle would look absent. Comparing values misses the contract's own case. A self-link on a node holding 1 is a cycle. Two distinct nodes holding 1, ending at nothing, are not.

Use two walks. The slow walk advances one link. The fast walk advances two. If there is no cycle, the fast walk reaches the end. If there is a cycle, the fast walk laps the slow walk and they stand on the same node.

## How it is used

A route that returns to a router already on the path will forward forever unless a check notices. A free list in an allocator can be corrupted into a loop, and the checker cannot allocate a second copy of the list to find out. A playlist that points back into itself repeats forever. The two-speed walk detects each loop.

## On this kata

An empty head returns false. Otherwise both walks start on the head. Move before you compare, so the shared start is not treated as a meeting.

Each step, the slow walk takes one link and the fast walk takes two. If either fast hop lands on nothing, return false. If the walks then stand on the same node, return true.

A cycle is a finite loop. Once both walks are inside it, the fast walk gains one node on the slow walk at every step. The gap along the loop shrinks by one and reaches zero. They meet on some node of the cycle. The meeting shows that a cycle exists. It does not name the first node of the cycle.

The chain 1, then 2, then 3, then nothing sends the fast walk off the end, so the answer is false. The chain whose last link returns to node 2 puts both walks on that loop, so the answer is true. A self-link meets on the first step and returns true. Two distinct nodes that both hold 1, the second pointing at nothing, return false.

The meeting happens within one pass. Only the two positions are stored.

## Check

Two distinct nodes both hold the value 1, and the second node points to nothing. What does the function return?

[The drill](../../../lessons/the-drill.md)
