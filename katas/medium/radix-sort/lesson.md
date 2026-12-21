# Lesson: Radix sort

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Radix sort orders non-negative integers one decimal digit at a time. The ones digit is the value modulo 10. The least-significant-digit variant sorts by the ones place first, then the tens place, and so on, through the highest place in the largest value.

Each pass is a counting sort on one digit, using ten counters. The pass must be stable: values that share the current digit keep the order they already had. That is what preserves the work of the earlier places.

## Why it matters

A comparison sort never uses the fact that an integer is a short row of digits. Counting sort on the whole integer demands a counter for every integer in the span. A long identifier makes that span enormous. One digit at a time keeps the counter table at size 10, and the number of passes equals the number of digits.

An unstable pass would scramble an earlier place. After the ones place has ordered 10 before 12, a tens pass that sees equal tens digits must leave 10 before 12.

## How it is used

Punched-card machines sorted a deck one column at a time, starting at the rightmost column. Each bin collected one digit. The next column repeated the process.

Programs sort account numbers and other non-negative identifiers the same way. Numeric order puts 2 before 10. Dictionary order on the printed characters would put the characters "10" first.

## On this kata

Return a new list and leave the input unchanged. A negative value is an error. Every occurrence stays.

Let d be the number of digits in the largest value. A shorter value is treated as if its missing high digits were 0. For place p from 0 up to d - 1, the digit of v is (v // 10^p) mod 10. Counting-sort the current list by that digit.

Stability comes from prefix sums and a left-to-right copy. Let start[digit] be the first output index of that digit's block. Walk the current list from left to right, write each value at start[its digit], and advance that start. Equal digits leave the buffer in their previous order.

After the pass for 10^p, the list is sorted by the integer formed from the digits up through that place. The next pass sorts a higher place and, being stable, keeps the lower places.

On 32, 5, 41, 8 the ones digits are 2, 5, 1, and 8. The stable pass produces 41, 32, 5, 8. The tens digits are then 4, 3, 0, and 0, and the next pass produces 5, 8, 32, 41. On 0, 10, 2 both ones digits of 0 and 10 are 0, so the ones pass keeps 0 before 10 and then places 2. The tens pass produces 0, 2, 10.

Each pass is O(n + 10). There are d passes, so the time is O(d (n + 10)).

## Check

After the ones-place pass on 32, 5, 41, and 8, what is the order, and which place does the next pass sort?

[The drill](../../../lessons/the-drill.md)
