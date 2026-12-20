# Lesson: Counting sort

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Counting sort orders integers by tallying how many times each value occurs, then writing those values back from smallest to largest. The value is an address into a table of counters. Two values are ordered because their addresses sit in order.

The span of a nonempty list is max - min + 1. That is the number of integers from the smallest value through the largest, including the gaps. A counter exists for each of them.

## Why it matters

A comparison sort needs on the order of n log n comparisons. When the span is small, the values are already addresses, and those comparisons are wasted. Counting then runs in O(n + span) time.

The shortcut collapses when the span is huge. Three integers a billion apart ask for about a billion counters. One hundred thousand integers from 0 to 100 ask for 101 counters. Memory is the cost you judge before choosing this sort.

A table indexed by the raw value also rejects a negative index. Subtracting the minimum shifts every value onto a range that starts at 0.

## How it is used

A school sorts a hundred thousand exam scores in the range 0 to 100. The span is 101, so the counter table is small beside the list.

Radix sort runs one counting sort per digit. Each digit lies in a fixed small span, which is the setting this algorithm is built for.

A graphics pass sorts pixels by a channel whose legal values are the integers 0 through 255. One counter per channel value writes them back in order.

## On this kata

Return a new list and leave the input unchanged. An empty list has no minimum. Return it at once.

On a nonempty list, find the minimum and the maximum. Allocate span counters, all zero. The counter for a value v lives at index v - min. Increment it once per occurrence. Then walk the counters from offset 0 upward. A counter that holds c at offset i contributes the value min + i exactly c times.

After the counting pass, the counter at offset i holds the number of copies of min + i. Writing from low offset to high offset produces ascending order. A repeated value stays repeated because the counter stores a multiplicity.

The list 4, 1, 3, 1, 2 has minimum 1, maximum 4, and span 4. The value 1 has count 2, and the result is 1, 1, 2, 3, 4. The list -1, 2, -1 has minimum -1, maximum 2, and span 4. Offset 0 holds the two copies of -1. Offset 3 holds the one copy of 2. The result is -1, -1, 2.

The passes over the values are O(n). The walk over the counters is O(span). Extra memory is the counter table.

## Check

For the values -1, 2, and -1, what is the span, and which offset holds the two copies of -1?

[The drill](../../../lessons/the-drill.md)
