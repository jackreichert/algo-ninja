# Lesson: Minimum rooms

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The minimum number of rooms is the largest number of meetings in progress at one moment. Each meeting occupies the half-open interval from its start up to, and not including, its end. A room freed at time t can host a meeting that starts at t. A meeting with equal start and end occupies a room only at that instant and releases it immediately. A meeting already in progress still holds its room.

## Why it matters

Checking every pair for overlap costs quadratic time and still does not name the deepest pile. Assigning rooms in arrival order fails when a meeting later in the list starts earlier and could have reused a room. The list may hold 10,000 meetings, and the aim is O(n log n).

A sweep keeps the end times of rooms that are busy. At each start it reuses a room whose end is already at or before that start.

## How it is used

A building assigns conference rooms. Two talks that touch at an endpoint share a room, because the first releases it when the second begins.

A cluster schedules jobs onto machines. The fewest machines is the deepest set of jobs whose intervals cover one common time.

Several zero-length handoffs at one instant can reuse a single room, one after another, while a long meeting that covers that instant keeps a different room.

## On this kata

Reject a meeting whose end is less than its start. An empty list needs 0 rooms.

Sort the meetings by start. Keep a min-heap of the end times of borrowed rooms. The root is the earliest end. For each meeting, if that root is less than or equal to the start, remove it. Then push this meeting's end. The heap's size is the number of rooms in use. The answer is the largest size reached.

The invariant is that every end still in the heap overlaps this start, and that a removed end was already free. The comparison is "less than or equal" because the interval is half-open. A zero-length meeting pushes an end equal to its start, so the next meeting at that instant finds a free room.

On (0, 30), (5, 10), (15, 20) the long meeting holds a room through time 30. The meeting (5, 10) opens a second room. By time 15 that room has ended, so (15, 20) reuses it. The peak is 2. On (1, 2), (2, 3) the first end equals the second start, so one room is enough. On (1, 5), (2, 6), (3, 7) each start arrives before every earlier end, so the peak is 3.

On (0, 5), (2, 2), (2, 2) the long meeting stays busy at time 2. Each brief meeting releases its room at once, so both share one extra room. The peak is 2.

Sorting is O(n log n). Each meeting pushes once and pops at most once, which is another O(n log n).

## Check

At time 2 in the meetings (0, 5), (2, 2), and (2, 2), why do the two brief meetings share one extra room?

[The drill](../../../lessons/the-drill.md)
