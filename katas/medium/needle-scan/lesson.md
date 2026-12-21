# Lesson: Needle scan

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A contiguous match is a start in the haystack where the following code points equal the needle, including case. Positions count from zero, and one emoji is one position. The result is the smallest such start. An empty needle matches at 0, even in an empty haystack. If nothing matches, the result is -1.

The linear search is the Knuth-Morris-Pratt scan. It uses the prefix function of the needle. At index i, that function stores the longest proper prefix of the needle's prefix ending at i that is also a suffix of it. Proper means the prefix is shorter than the string being measured.

## Why it matters

Trying every start, and comparing the needle there, is correct and can take time proportional to the product of the lengths. On two strings of length 100,000 that product is too large. The contract asks for the sum of the lengths.

The prefix function records how much of the needle is still matched after a failure, because a suffix of the matched text is again a prefix of the needle. The scan never moves backward in the haystack.

## How it is used

A text editor jumps to the first occurrence of a search string.

A genome scanner looks for a motif in a long chromosome. A quadratic check of every start does not finish with the data.

A log processor hunts for the first copy of a case-sensitive signature in a long file.

## On this kata

If the needle is empty, return 0. Otherwise build the prefix function and scan.

Walk the needle from the second code point, keeping the border length k of the prefix so far. When the next code point equals the code point at k, the border grows. When it differs and k is positive, replace k by the prefix function at k - 1 and retry. For the needle aa, the second character has border 1. For the needle bca, every border is 0.

The scan keeps q, how many needle code points match the end of the haystack text read so far. For each haystack code point, while q is positive and the code point differs from the needle at q, set q to the prefix function at q - 1. If the code point then equals the needle at q, add one to q. If q reaches the needle length, return the current haystack index minus that length plus one. If the loop ends, return -1.

The invariant is that q is the longest needle prefix that is a suffix of the haystack region read so far. Each haystack index advances once, and each fall of q is paid for by an earlier rise. The time is O(len(haystack) + len(needle)). Extra memory is one integer per needle code point.

In abcabca the needle bca matches at index 1 and again at index 4. The scan returns 1. In aaaa the needle aa matches at 0. The needle d inside abc returns -1.

## Check

In abcabca the needle bca also starts at index 4. Why does the scan return 1?

[The drill](../../../lessons/the-drill.md)
