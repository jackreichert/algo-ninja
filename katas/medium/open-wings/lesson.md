# Lesson: Open wings

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

An open wing is a largest set of open cells that can reach one another by steps through open floor. A step moves up, down, left, or right. A cell that touches another only at a corner does not share a wing with it. Diagonal contact is not a step. Walls are closed. An isolated open cell is a wing of its own, because the set containing only that cell is connected.

Largest means the set contains every open cell that can reach any member. Two wings never share a cell. Every open cell belongs to exactly one wing. The count of wings is the count of those sets.

## Why it matters

Counting open cells counts seats. A corridor of many cells is one wing. A plan of single cells separated by walls is many wings, even with the same number of open cells.

A scan of immediate neighbors, with no further steps, misses a link through a third cell. The search follows the whole chain. Marking a cell when it is first reached keeps a later wing from counting it again.

## How it is used

An office plan asks how many rooms the walls have cut apart. A satellite image asks how many lakes sit in a region when corner contact does not merge them. A game map asks how many caverns a player can explore without digging.

## On this kata

Reject a plan whose rows have different lengths, or whose symbols are anything other than `.` and `#`. Leave the plan unchanged. An empty plan, a plan of empty rows, or a plan made entirely of walls has no open cell and returns 0.

Scan every cell. Ignore a wall, and ignore an open cell already marked. An unmarked open cell starts a wing. Add one to the count, then mark every open cell reachable by the four steps. A stack or a queue holds that frontier. Mark a cell when it joins the frontier. When the frontier empties, resume the scan.

On `[".##", ".#.", "##."]` the open cells are the top-left, the middle-left, and the middle-right. The two left cells share a side. The middle column is a wall, so the right cell shares no side with them. The count is 2. On `[".#", "#."]` the open cells meet only at a corner, so the count is 2. A row `"..."` is one wing. A row `"###"` has none. An empty plan returns 0. A plan of one open cell returns 1.

Each cell is examined a constant number of times, so the time follows rows times columns, up to 500 on a side. A winding corridor can be as long as the plan. A recursive fill would put that many frames on the call stack. An explicit stack or queue keeps the same marks.

## Check

On `[".#", "#."]`, why do the two open cells form two wings rather than one?

[The drill](../../../lessons/the-drill.md)
