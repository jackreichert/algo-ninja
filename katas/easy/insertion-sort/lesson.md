# Lesson: Insertion sort

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Insertion sort orders a list by growing a sorted prefix one element at a time. The result is nondecreasing. Equal values are kept. The input list is left unchanged. The insertions happen in a copy. An empty input returns a new empty list.

A prefix of length one, the first element, is already sorted. Each later element is taken out and inserted back into the prefix so the prefix stays nondecreasing. Prefix elements that are strictly greater than the new element shift one place toward the end. The new element occupies the hole they opened. The shift stops when the scan reaches a prefix element that is less than or equal to the new element. An equal value already in the prefix therefore stays to the left of the new copy.

## Why it matters

Selection sort scans the whole remaining suffix before it fills the next position. It does that even when the next element is already where it belongs. Insertion sort spends its work on the prefix, and only on the part of the prefix that is greater than the new element.

On a list that is already sorted, each new element is greater than or equal to the last element of the prefix. The insertion stops after one comparison and shifts nothing. The whole sort is then one pass. On a list in reverse order, each new element travels to the front, and the comparisons grow with the square of the length. The sorted prefix is what makes the nearly sorted case close to linear.

## How it is used

A person sorting a hand of cards picks up one card at a time and slides it into the ordered part of the hand. That slide is insertion sort.

A log that is ordered except for a few recent arrivals is the setting this algorithm is kept for. Each arrival shifts a short distance. Values can be placed as they arrive, because the prefix does not need the values still to come.

## On this kata

The invariant is the prefix of the working copy. Its first elements are nondecreasing, and they are the elements already inserted. The step takes the next element out, shifts strictly greater prefix elements one place to the right, and writes the element into the hole. The prefix grows by one.

On `[5, 1, 4, 2]` the prefix starts as `[5]`. Inserting 1 shifts 5 and yields `[1, 5]`. Inserting 4 shifts 5 and yields `[1, 4, 5]`. Inserting 2 shifts 5 and then 4, and yields `[1, 2, 4, 5]`. On `[2, 2, 1]` the prefix `[2, 2]` receives 1 at the front and yields `[1, 2, 2]`. Both 2s remain, in the order they already had. The original list is unchanged. An empty input returns a new empty list.

Nearly sorted input stays close to one comparison per element. Reverse order is quadratic.

## Check

When the prefix is `[1, 4, 5]` and the next element is 2, which values shift, and where does 2 land?

[The drill](../../../lessons/the-drill.md)
