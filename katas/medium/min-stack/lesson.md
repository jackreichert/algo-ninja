# Lesson: Minimum stack

This lesson explains the idea. It does not show the moves that pass the tests.

## What it is

A minimum stack is a stack that reports its top value and its smallest stored value, both in constant time.

A stack is a sequence with one open end, the top. Push adds a value there. Pop removes that value and returns it. Top returns it and leaves it in place. Minimum returns the smallest value still stored and changes nothing. A new stack is empty. Pop, top, and minimum are errors on an empty stack.

Constant time means the work of a call stays fixed as the stack grows taller.

## Why it matters

An ordinary stack returns its top in constant time. The smallest value may sit anywhere underneath. Walking down to it takes time proportional to the height, and the contract forbids that walk.

The pop that removes the current minimum is the sharp case. The next minimum is some earlier value, and it has to be ready at once. In the assignment, the minimum is 2 while 2 sits above 5 and 3. After 2 is popped, the minimum is 3 again and the top is 5. A record of only the single smallest value would have forgotten 3.

A sorted side collection can find a minimum, but inserting into it is not constant time. Pop must still return the latest push, which may be a different value from the minimum.

## How it is used

An undo stack can name the smallest font size still recorded without unloading the undo entries. A stack of nested price quotes can display the lowest quote still in force while the newest quote stays on top. A call stack can track the tightest budget still live and update it when the top frame returns.

The latest item and the smallest item are different questions. Both are asked often. Neither may scan the whole history.

## On this kata

Each push adds one copy of its value. Pop removes that copy and returns it. Top returns it without removing it. Minimum returns the smallest value still present.

Push 3, then push 5. The minimum is 3 and the top is 5. Push 2. The minimum is 2 and the top is 2. Pop returns 2. The stack again holds 3 under 5, so the minimum is 3 and the top is 5.

If two copies of the smallest value are present, the minimum is that value. Popping one copy leaves the other, so the minimum stays. Popping the last copy reveals whatever smallest value remains.

On an empty stack, pop, top, and minimum fail. They do not invent a value. Each successful call, including a minimum that follows a pop, finishes in constant time.

## Check

You push 3, then 5, then 2, and then you pop once. What does minimum return?

[The drill](../../../lessons/the-drill.md)
