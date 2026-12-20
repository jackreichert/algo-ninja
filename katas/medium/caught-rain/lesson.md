# Lesson: Caught rain

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A row of bars traps rain in the dips between them. Each entry of `heights` is the height of a bar one unit wide. Water fills until it spills over an end of the row. One unit of water can stand above a bar only when some bar on the left and some bar on the right both reach that height.

The water above a bar is the gap between the bar and the lower of those two side-maxima. A bar as tall as that bound holds nothing above it. An empty row holds 0. A negative height raises.

In `[2, 0, 1, 0, 3]` the depths are `[0, 2, 1, 2, 0]`, and the total is 5. In `[1, 2, 3]` the row only rises, so the total is 0. In `[3, 0, 0, 3]` each interior bar holds 3, so the total is 6.

## Why it matters

The definition asks, at every index, for the tallest bar to the left and the tallest bar to the right. Recomputing those scans at every index repeats the same work. Storing both scans uses memory that grows with the row. The row may hold a hundred thousand bars. The assignment asks for one pass and a fixed amount of extra memory.

Two running bounds carry the same facts. One is the tallest bar seen from the left edge. The other is the tallest bar seen from the right edge. The side with the smaller bound can be settled, because the opposite bound is already at least as high. Those two integers stay fixed as the row grows.

## How it is used

A street model estimates how much water a line of known curb heights will pool. Each address is a bar. The pooled depth is the gap under the weaker bounding curb.

A terrain cut uses the same total. The planner asks how much the valleys hold before they spill off the ends. A score that picks one pair of walls is a different total. This total adds a depth at every index.

## On this kata

The invariant is the two bounds and the unsettled middle. Depths outside that middle are final. The step compares the bounds and settles one bar on the side with the smaller bound. Equal bounds settle the left side. If that bar is taller than the bound, the bound becomes the bar and the depth is zero. If the bar is shorter, add the bound minus the bar and leave the bound unchanged. Then that index moves inward.

On `[2, 0, 1, 0, 3]` the gaps total 5. On `[1, 2, 3]` the total stays 0. On `[3, 0, 0, 3]` the total is 6. On `[1, 0, 4, 0, 2]` the dips contribute 1 and 2. The two longer rows total 7.

Each index moves inward once, so the time is linear. The extra memory is the two bounds and the total.

## Check

Why does `[1, 2, 3]` hold no water, even though the rightmost bar is the tallest bar in the row?

[The drill](../../../lessons/the-drill.md)
