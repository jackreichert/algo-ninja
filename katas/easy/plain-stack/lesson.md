# Lesson: Plain stack

This lesson explains the idea. It does not show the moves that pass the tests.

## What it is

A stack is a sequence of values with a single designated end, called the top. Push adds a value at the top. Pop removes the top value and returns it. Top returns that value and leaves it stored. The value added most recently is the first value that comes back out. This order is last in, first out.

The size is the number of stored values. Duplicate values count separately. An empty stack has size zero, and the emptiness test reports that fact. Pop and top on an empty stack have no value to return, so they raise. In Python the failure is `ValueError`. In JavaScript it is `Error`. The stack starts empty and holds integers. It does not reorder buried values on its own.

## Why it matters

A sequence that makes room at the front by sliding every later value over spends time that grows with the size. Each call on this stack is required to be constant time. The stack discipline is the permission to change the top and leave every buried value where it is. The emptiness test, the size, and a look at the top do not walk the buried values.

A queue returns the oldest value. That is a different contract. On a stack the oldest value stays buried until every value above it has left. The two structures answer different questions about which value is next. Algorithms that need the most recent unfinished item need the stack.

## How it is used

A call stack stores a function's return point and its local values. The call that started last is the call that returns first. The caller's frame is still there, underneath.

An undo log is a stack of edits. The last edit is the first edit reversed. Older edits wait under it.

A parser keeps open phrases in a stack. The phrase that opened last is the phrase that must close next. The bracket problem later in the course is that use. This exercise builds the stack those algorithms sit on.

## On this kata

The caller starts with an empty stack of integers, kept in a list. Push 1, then push 2. The top is 2, and the size is 2. The first pop returns 2 and leaves 1 on top. The second pop returns 1 and leaves the stack empty. A further pop or top raises. Two stacks are separate objects. A push into one does not change the other.

Push and pop touch the top only, so each call is constant time. Top, size, and the emptiness test are constant time as well.

## Check

After the pushes of 1 and then 2, which value does the first pop return, and which value is then on top?

[The drill](../../../lessons/the-drill.md)
