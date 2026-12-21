# Lesson: Frequent alerts

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A frequency ranking lists distinct names by how often they occur, highest count first. Names with the same count are tied. This ranking breaks a tie by reading Unicode code points from left to right and keeping the smaller code point first. If one name is a proper prefix of the other, the shorter name comes first. A capital letter and a small letter are different names.

The result is the first k names in that order. When fewer than k names occur, every distinct name is returned, still in rank order.

## Why it matters

Scanning once per requested slot repeats the count and still has to apply the tie rule by hand. A champion variable remembers one name and loses the second place, including the loser of a tie. The log can hold 100,000 entries, so the work should be one count plus an ordering of the distinct names.

A heap of size k helps when k is tiny and the vocabulary is huge. When k is close to the number of distinct names, that heap saves nothing. The contract accepts a full sort of the distinct names in either case.

## How it is used

An operations board shows the alert names that fired most often in the last hour. Equal counts must come out in an explained order so two operators see the same board.

A reviewer asks for the top exception types in a log. A name that loses a tie is absent because of the code-point rule, which the board can state.

A search box ranks query strings by popularity and, on an equal count, by dictionary order. A shorter string precedes a longer string that begins with it.

## On this kata

Count every name in one pass, in a map from name to count. Sort the distinct names by this comparison. The higher count comes first. On an equal count, compare code points from the left, and let the first smaller code point win. If one name ends while the other continues, and every compared point matched, the shorter name comes first.

Return the first k names. If k is 0, or the log is empty, return an empty list. If k exceeds the number of distinct names, return all of them. A negative k is an error even on an empty log.

On a, b, a, c, b, a the counts are a three times, b twice, and c once. The first two names are a, then b. On b, a each name occurs once, and a precedes b, so the result is a, then b. On a, a, b, b, c with one slot, a and b both occur twice. The tie keeps a.

Counting is linear in the log. Sorting d names costs O(d log d) comparisons. A size-k heap with the same comparison drops that to O(d log k) when only a short head is required. Both honor the cutoff.

## Check

In the log a, a, b, b, c with one slot, why is the only returned name a?

[The drill](../../../lessons/the-drill.md)
