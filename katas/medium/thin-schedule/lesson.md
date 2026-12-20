# Lesson: Thin schedule

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A thin schedule is the smallest number of whole blocks you can delete so that no two survivors share a time.

A block is a closed interval. Sharing an endpoint is a conflict. (1, 2) and (2, 3) conflict at time 2. (1, 2) and (3, 4) share nothing. A block may start and end at the same instant, and any other block that covers that instant conflicts with it. A schedule that is already clean returns 0.

## Why it matters

Trying every subset is exponential, and the list can hold ten thousand blocks. A cheaper rule also fails. Sort by start and keep a block whenever it misses the one kept last. On [(1, 4), (2, 3), (4, 6)] that rule keeps (1, 4) and then deletes the other two, because (4, 6) shares the endpoint 4. One deletion is enough. Remove (1, 4), and (2, 3) and (4, 6) share no time.

Among the blocks that could be kept next, keep the one that ends earliest. It leaves the most room.

## How it is used

One classroom hosts as many classes as possible by keeping the class that frees the room first. A channel packs shows onto one feed the same way. A machine that runs one job at a time uses the same choice when the goal is the largest number of jobs, which is the same set as the fewest removals.

## On this kata

Reject a block whose end comes before its start. Sort the rest by ending time. Scan from the earliest end toward the latest. Keep a block when its start is strictly greater than the end of the last block you kept. A start that equals that end still shares the instant, so the block is a removal. Removals are the length of the list minus the number kept.

The exchange reason is short. If a largest conflict-free subset uses a later-ending block in the region you are deciding, swap in the block that ends earlier. The subset stays the same size, and everything after it still fits. Repeating that swap produces the scan's subset.

Walk [(1, 4), (2, 3), (4, 6)]. Ending order is (2, 3), then (1, 4), then (4, 6). Keep (2, 3). The block (1, 4) starts at 1, which is not after 3, so it goes. The block (4, 6) starts at 4, which is after 3, so it stays. One removal.

(1, 2) then (2, 3) keeps the first and removes the second. (1, 2) then (3, 4) keeps both.

Sorting dominates, so the time is proportional to n log n. After the sort, the scan stores the last end and a count.

## Check

Sorted by ending time, (2, 3), (1, 4), and (4, 6) are considered in that order, and (2, 3) is kept. Which of the other two blocks does the scan also keep?

[The drill](../../../lessons/the-drill.md)
