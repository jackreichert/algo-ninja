# Lesson: Bubble sort

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Bubble sort orders a list by repeatedly swapping neighboring values that are out of order. The result is nondecreasing: each element is less than or equal to the element after it. Equal values are kept. The input list is left unchanged. The swaps happen in a copy. An empty input returns a new empty list.

A pass walks the unsorted region from the front. Whenever an element is greater than the next element, the two exchange places. The larger neighbor moves one step toward the end. When the pass finishes, the largest value in that region sits at the end of the region. That value is settled. The next pass works on the prefix that remains.

## Why it matters

Selecting a minimum from the whole unsorted suffix, and swapping it into place, is a different sort. It also orders the list. Its comparisons do not become a short witness when the list is already ordered. Bubble sort asks a local question: are these two neighbors in order? A copy that is already nondecreasing produces a pass with no swaps. That pass shows every neighboring pair is in order, so the whole copy is in order, and the algorithm stops.

The cheap case is one pass, linear in the length. A reverse-ordered list swaps on almost every comparison and needs a pass for almost every element. The number of comparisons then grows with the square of the length. The algorithm stays the neighbor pass.

## How it is used

A classroom demo of order uses bubble sort because one inversion, a neighboring pair that is out of order, moves one step toward its place on each look.

A list that was ordered and then disturbed by a few adjacent exchanges finishes in a few passes. The pass that swaps nothing is the reason the algorithm fits that setting.

A line of hardware comparators, each cell looking at two neighbors, is the same pass laid out in space. This kata runs those passes one after another.

## On this kata

The invariant after a settling pass is that the last element of the region just scanned is a largest element of that region, and later passes leave it there. The step compares one neighboring pair and swaps when the left value is greater. A full pass with no swaps ends the work. The copy is then nondecreasing.

On `[5, 1, 4, 2]` the first pass swaps 5 with 1, then 5 with 4, then 5 with 2. The copy becomes `[1, 4, 2, 5]`. The 5 is settled. The next pass swaps 4 with 2 and yields `[1, 2, 4, 5]`. A later pass finds every neighbor in order and stops. On `[]` the result is a new empty list. The original list is unchanged.

The worst case uses a quadratic number of comparisons. Sorted input stops after a single pass.

## Check

After the first pass on `[5, 1, 4, 2]`, which value sits in the last position, and why do later passes leave it there?

[The drill](../../../lessons/the-drill.md)
