# Lesson: Short codes

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A prefix code assigns each symbol a distinct binary string so that no code is a prefix of another. A decoder reads bits until they equal some code, and it knows the symbol has ended. The cost of a symbol is its frequency times its code length in bits. The cost of an assignment is the sum of those products. A lone symbol may use the empty code, which costs 0.

## Why it matters

A fixed-length code spends the same number of bits on a rare symbol as on a frequent one. The frequent symbol should get the shorter code.

If one code is a prefix of another, the decoder cannot tell whether the bits so far are a finished symbol or the start of a longer one. The prefix rule removes that doubt. Among prefix codes, Huffman coding builds the cheapest lengths: merge the two lightest weights first, and repeat.

## How it is used

A compressor stores the common letters of a document in fewer bits than the rare letters, and it keeps a table so the decoder can reverse the bits.

A protocol spends short frames on the messages it sends most often. The set stays prefix-free, so a receiver splits a bit stream without delimiters.

## On this kata

Each input pair is a symbol and a frequency. Reject an empty list, a repeated symbol, or a frequency below 1. Return only the total cost.

Start with one leaf per symbol, weighted by its frequency. While two or more trees remain, remove the two of smallest weight and hang them under a parent whose weight is their sum. A heap finds those two trees. When one tree remains, a symbol's code length is its depth. The total cost is the sum of frequency times depth. It also equals the sum of the internal-node weights, because each frequency is counted once per ancestor.

The invariant is that every partial tree is a prefix code for its leaves, and that the next parent joins the two lightest weights. Swapping two children changes the bit strings and leaves the depths alone, so two assignments can share the optimal cost.

On frequencies a 5, b 2, and c 1, merge b and c into a node of weight 3, then join that node with a under a root of weight 8. The depth of a is 1. The depths of b and c are 2. The cost is 5 times 1, plus 2 times 2, plus 1 times 2, which is 11. One matching assignment is 0 for a, 10 for b, and 11 for c. Giving a the long code instead would cost more, because the heavy symbol would sit deeper. A single symbol costs 0. Two symbols of frequency 1 each sit at depth 1, so the cost is 2.

There are n - 1 merges. With a heap, the work is O(n log n).

## Check

For a, b, and c with frequencies 5, 2, and 1, which pair merges first, and which depths produce the total 11?

[The drill](../../../lessons/the-drill.md)
