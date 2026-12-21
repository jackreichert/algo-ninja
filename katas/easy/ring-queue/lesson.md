# Lesson: Ring queue

This lesson explains the idea. It does not show the moves that pass the tests.

## What it is

A queue returns values in the order they arrived. The oldest waiting value is the front. Enqueue adds a value at the back and reports whether it fit. Dequeue removes the front and returns it. Front returns the oldest value and leaves it stored. This order is first in, first out.

A ring queue keeps that order in a list with one slot per value the queue can hold. The list does not grow. When the oldest value leaves, the values still waiting stay in the slots where they were written. Nothing slides down to close the gap. The slots form a circle. After the last slot, the next slot is the first slot again. A new value may sit in a free slot back at the beginning while older values are still sitting further along. That return to the beginning is the wrap.

The capacity is the most values the queue can hold. A capacity below 1 raises. Enqueue on a full queue returns false and leaves the queue unchanged. Dequeue and front on an empty queue raise. Size is the number of stored values. Capacity 1 is full after one enqueue and empty after one dequeue.

## Why it matters

A queue that slides every waiting value down to close a gap still has the right order. The slide copies values that did not need to move, so dequeue grows with the number waiting. The contract asks for constant time on every call, and the list length stays equal to the capacity.

The circle holds the cost down. A departure leaves a free slot, and the next enqueue writes that slot wherever it sits. Waiting values stay put, so the oldest one can leave without a slide.

## How it is used

A keyboard buffer stores keystrokes until the program reads them. The first key typed is the first key read. A later key can reuse a slot already read, back at the start of a fixed block.

A network interface queues packets in a fixed ring. One side enqueues. The other dequeues. Packets between those two places stay where they were written. The producer stops when every slot is taken. The consumer stops when none are taken.

## On this kata

Capacity 3. Enqueue 1, then 2, then 3. Each returns true. Every slot is taken, so enqueue 4 returns false. The queue still holds 1, 2, and 3.

Dequeue returns 1, the value that arrived first. The values 2 and 3 stay in the slots where they were written.

Enqueue 4 returns true. There is no fourth slot. The value 4 sits in a slot the list already has, back toward the beginning, while 2 and 3 have not moved. Front is 2, because 2 has now been waiting the longest. Dequeue then returns 2, then 3, then 4.

Every call is constant time. The list length stays equal to the capacity.

## Check

After dequeue has returned 1 from the full queue of 1, 2, and 3, why can enqueue 4 return true while 2 and 3 stay where they were written?

[The drill](../../../lessons/the-drill.md)
