# Lesson: Doubly list

This lesson explains the idea. It does not show the moves that pass the tests.

## What it is

A doubly linked list is a chain of nodes in which each node stores a value, a link to the next node, and a link to the previous node.

The list remembers the front node and the back node. Next links walk toward the back. Previous links walk toward the front. An empty list has neither end, and both of its listings are empty.

Append adds a node at the back. Prepend adds a node at the front. Both are constant time. Delete removes the first match from the front and returns true, or returns false and leaves the list unchanged when the value is absent. Finding the value takes time proportional to the length. Removing a node you already hold is constant time. The forward listing reads front to back. The backward listing reads back to front by following previous links. Neither listing changes the list.

## Why it matters

A singly linked list gives each node only a next link. The backward listing then has no previous link to follow. Removing a node you already hold has the same gap. The predecessor is the node that must be retargeted, and a forward-only node cannot see it. The contract makes removal of a known node constant time, and it builds the backward listing by following previous links.

An array makes append at the end cheap and makes prepend shift every stored value. A deletion in the middle shifts every later value. The contract makes prepend as cheap as append. The two links, plus a remembered front and back, are what make both ends cheap.

## How it is used

A playlist sits on the track that is playing and steps one node forward or one node backward. A text editor stores lines as nodes so a line can be inserted or removed without sliding the document. A browser history moves back to the previous visit and forward to the next one.

The sequence is edited at a known node and read in either direction, without shifting every element.

## On this kata

Start empty. Both listings are empty.

Append 1, append 2, and prepend 0. The front is 0 and the back is 2. The forward listing is 0, then 1, then 2. The backward listing is 2, then 1, then 0.

Delete 1. The search from the front finds the first match, removes that node, and returns true. The forward listing is 0, then 2. The backward listing is 2, then 0. A later delete of a missing value returns false, and both listings stay as they were.

A repeated value would lose only its first match. The later copy would stay. Append and prepend would remain constant time. The walk that finds a value would remain the slow part of delete.

## Check

After you append 1, append 2, and prepend 0, what does the backward listing return?

[The drill](../../../lessons/the-drill.md)
