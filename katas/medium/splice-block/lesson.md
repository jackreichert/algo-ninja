# Lesson: Splice block

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Splicing a block inserts one new closed period into a schedule and folds it into every existing period it touches.

The existing blocks are ordered by start time, and they share no instants. The new block may overlap one of them, sit in a gap, fall off either end, or bridge several. Touching at a single endpoint is enough to combine blocks. The combined block runs from the earliest start in the group to the latest end.

## Why it matters

Merging an arbitrary list spends its time on a sort. Here the sort is already done, and the gaps are real gaps. Sorting again on every insertion repeats work the caller has paid for. The aimed bound is one linear pass.

A plain insertion that does not fold leaves overlapping coverage in the list. In the first example, (3, 9) meets both (1, 4) and (8, 10). The continuous stretch is one block from 1 through 10.

## How it is used

A reservation desk adds one booking to a list of bookings that do not overlap. A painter adds one stroke to a sorted list of painted segments. A coverage map adds one sensor range to ranges stored without overlap.

## On this kata

Build a new list and leave the old list unchanged. An empty schedule returns a list that holds only the new block. If any block has an end before its start, raise an error.

Copy every existing block that ends strictly before the new start. Those blocks share no instant with the newcomer.

Then fold. Start a span equal to the new block. Each following block whose start is still at most the span's end touches it. Move the span's start earlier if that block starts earlier, and its end later if that block ends later. The input is sorted, so the first block that starts after the span's end, and every block after it, sits strictly to the right.

Append the span. Copy the blocks on the right in their existing order.

The output so far is sorted, its blocks share no instants, and it covers exactly the blocks already passed.

Walk [(1, 4), (8, 10)] with (3, 9). The block (1, 4) does not end before 3, so it enters the fold and the span becomes (1, 9). The next start is 8, still within 9, so the end moves to 10. The result is [(1, 10)].

Walk [(1, 2), (5, 6)] with (9, 10). Both existing blocks end before 9, so both are copied and (9, 10) is appended.

The pass looks at each block once. The new list holds one entry per surviving block.

## Check

While (3, 9) is folded into [(1, 4), (8, 10)], the span ends at 9 when (8, 10) is considered. What is the only block in the result?

[The drill](../../../lessons/the-drill.md)
