# Lesson: Sample kata

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A running total is one number that stands for every value seen so far. Start at zero, because the sum of no values is zero. Each new value updates that number by addition. When the sequence ends, the number is the sum.

The order of addition does not change the sum of integers. Negatives and duplicates are ordinary values. Each of them is added once.

## Why it matters

A second pass over the sequence would add the same values again and still produce the sum. The extra pass costs time and does not change the result. One pass is enough because addition can forget the earlier values once they have been folded in.

That fold is the pattern behind counters, averages, and checksums. Keep the part of the past the question still needs, and discard the rest.

## How it is used

A cashier adds each price to the amount due and does not keep a second copy of the tape in order to know the total. A packet counter on a router adds one for each packet it forwards. A grade book adds each score once when it computes the total for a student.

## On this kata

Walk the list from the first value to the last. Keep one integer, initially 0. Add the current value to it, then move on. An empty list never enters the loop, so the result stays 0. The walk is linear in the length of the list. The extra memory is a constant, the total itself.

## Check

The list is `[-2, -2]`. What is the total, and how many additions does the walk perform?
