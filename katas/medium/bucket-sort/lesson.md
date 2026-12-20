# Lesson: Bucket sort

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Bucket sort divides a numeric range into consecutive groups called buckets, drops each value into its group, sorts each group, and concatenates the groups. An earlier bucket holds values less than or equal to those in a later bucket. Once each bucket is sorted, the join is sorted.

This assignment uses exactly as many buckets as there are values, and it sorts each bucket with insertion sort. Insertion sort walks each later value backward and shifts larger neighbors right until the value sits in order.

## Why it matters

A comparison sort spends about n log n comparisons even when the values spread evenly across a known range. Counting sort gives every integer in the span its own counter, which is wasteful when the span is far larger than n. Buckets sit between those choices. There are n of them, so several integers share a bucket, and a short insertion sort finishes the group.

If every value lands in one bucket, that insertion sort is quadratic.

## How it is used

A lab sorts measurements that fall uniformly between a known low and a known high. Equal-width bins receive them, and each bin is sorted locally.

A grader drops integer scores into a fixed number of bands and insertion-sorts each band.

## On this kata

Return a new list and leave the input unchanged. The empty list has zero buckets. A negative value is an error. The list 8, 1, 4, 9, 2 becomes 1, 2, 4, 8, 9. The list 0, 0, 3 becomes 0, 0, 3.

Let n be the length, and let min and max be the extreme values. Place each value v in bucket (v - min) * n // (max - min + 1). The index runs from 0 through n - 1. When every value is equal, the denominator is 1 and every value goes to bucket 0.

Append values in the order you meet them. Insertion-sort the bucket, and stop a backward shift when the previous value is less than or equal to the new one, so equals keep their arrival order. Then write the buckets from 0 through n - 1.

Every value in bucket i is less than or equal to every value in bucket i + 1. A local sort never needs to trade a value with another bucket.

On 8, 1, 4, 9, 2 the length is 5, the minimum is 1, and the maximum is 9. The value 1 goes to bucket 0, and so does 2. The value 4 goes to bucket 1, 8 goes to bucket 3, and 9 goes to bucket 4. The join is 1, 2, 4, 8, 9. On 0, 0, 3 the zeros share bucket 0 and 3 lands in the last bucket.

Placing values is O(n). The insertion sorts cost the sum of the squares of the bucket sizes: near linear when each bucket is small, and quadratic when one bucket holds every value.

## Check

On 8, 1, 4, 9, and 2, which bucket receives both 1 and 2, and what is the joined list?

[The drill](../../../lessons/the-drill.md)
