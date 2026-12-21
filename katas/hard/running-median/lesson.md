# Lesson: Running median

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The median is the middle of a list of numbers once they stand in numerical order. When the count is odd, one value sits in the middle, and that value is the median. When the count is even, two values sit in the middle. The median is their mean: add them and divide by two. A fractional part stays in the result.

A running median is that number after every arrival. Each addition records one more occurrence. Duplicates each take a place. Earlier values stay. A query reports the median and leaves the collection unchanged.

## Why it matters

The mean is a different summary. It adds every value and divides by the count, so one outlier pulls it. The values 1, 1, and 100 have mean 34 and median 1. A report of typical behavior wants the middle.

A list kept in sorted order can name the middle at once. Inserting the next arrival may shift every later entry, so one insertion takes time linear in the count so far. Sorting from scratch after every add repeats still more work. The contract allows up to 100,000 additions, and each addition and each query must finish in O(log n) time or better, where n is the number of values so far.

A structure that stores only the running sum can update the mean in constant time. It has discarded the order, so it cannot point at the middle value.

Two heaps keep the order you need and discard the rest. The lower half sits in a max-heap, so its largest value is on top. The upper half sits in a min-heap, so its smallest value is on top. The two sizes differ by at most one. After each arrival, the tops are the one or two middle values.

## How it is used

A web service tracks the median latency of requests. One timeout stretches the mean. The median stays near the latency that half of the requests beat.

A sensor log publishes a running median of temperature so a single bad reading does not move the figure the way it moves an average.

An economist publishes median household income. The middle household is the summary. The richest household does not drag that middle up in proportion to its income.

## On this kata

A new stream is empty. The median of an empty stream is an error. Each add records one integer, including a repeat. A later median call does not add a value and does not remove one.

Add 1. The only value is the middle, so the median is 1. Add 2. The ordered pair is 1, 2. The count is even, so the median is the mean 1.5. Add 3. The ordered triple is 1, 2, 3, and the middle is 2.

Start again and add 3, then 1, then 2. After 3 the median is 3. After 3 and 1 the ordered pair is 1, 3, and the mean is 2. After 3, 1, and 2 the ordered triple is 1, 2, 3, and the middle is 2.

Place each arrival on the side it belongs to, then move one top across if the sizes differ by more than one. An odd count leaves the extra value in the lower half, and the median is that top. An even count takes the mean of the two tops. Each add and each query follows the height of a heap, which is logarithmic in the number of values so far. Library heaps are allowed.

## Check

After a fresh stream receives 3 and then 1, which two values form the median, and what number do you report?

[The drill](../../../lessons/the-drill.md)
