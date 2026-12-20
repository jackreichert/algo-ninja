# Lesson: Bar span

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The bar span is the area of the largest rectangle that fits under a row of adjacent bars.

Each bar has width 1 and stands on a shared baseline. A candidate rectangle sits on that baseline, covers consecutive bars, and is no taller than the shortest bar it covers. Area is width times height. An empty row has area 0. A bar of height 0 is allowed. A negative height is an error.

## Why it matters

Every left and right edge determines a rectangle once you know the shortest bar between them. Scanning for that minimum on every pair of edges is cubic, and a running minimum over the right edge is still quadratic. A hundred thousand bars makes a square too slow. The contract asks for one pass and extra memory proportional to n.

Every rectangle has a shortest bar. For each bar, take the widest rectangle whose height equals that bar. It runs left through taller neighbors and stops at a shorter one. It runs right through taller or equal neighbors and stops at a shorter one. Giving the equals to one of the shortest bars counts that rectangle once.

## How it is used

A row of unit-width lots asks for the largest rectangular footprint that stays under each lot's height limit. A memory map asks for the largest free rectangle under a histogram of occupied heights.

## On this kata

Reject a negative height first. An empty row returns 0.

Walk left to right with a stack of indexes whose heights strictly increase. They have not yet met a shorter bar on their right. When the new bar is shorter than the top, that top bar's right boundary is the new index. Pop it. The nearest shorter bar on its left is the new top, or the position before the row if the stack is empty. The width is the gap between those boundaries. Record height times width.

After the last bar, close the stack as if a bar of height 0 stood just past the end. That zero is not part of the row. It forces every remaining bar to record its area.

Each index is pushed once and popped once. The pass is linear, and the stack holds at most n indexes.

In [1, 3, 2, 1], the bar of height 3 closes when 2 arrives. A shorter 1 stands on its left, so its area is 3. The bar of height 2 closes when the final 1 arrives. Its width covers the 3 and the 2, so its area is 4. The opening 1, closed by the trailing zero, spans all four positions at height 1 and also has area 4. The largest area is 4.

In [2, 1, 2], either bar of height 2 has area 2 alone. The middle bar is the shortest of the whole row, so its rectangle has width 3 and area 3.

## Check

In [1, 3, 2, 1], the bar of height 2 is bounded by the opening 1 and the final 1. What area does that rectangle have?

[The drill](../../../lessons/the-drill.md)
