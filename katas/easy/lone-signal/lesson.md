# Lesson: Lone signal

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A lone signal is the one identifier that appears once in a list where every other identifier appears twice. Identifiers are integers. They may be negative, zero, or positive. A list of one identifier has that identifier as its answer. An empty list breaks the frequency rule, so the function raises.

In `[7, 3, 5, 3, 7]` the identifiers 7 and 3 are the pairs. The lone identifier is 5. In `[0, 0, 8]` the two zeros are the pair, and 8 remains. In `[4]` the answer is 4.

Exclusive or, written XOR, combines two bits and yields 1 when the bits differ, and 0 when they are the same. On an integer it does that in every bit position. XOR with 0 leaves an integer unchanged. XOR of an integer with itself yields 0. The operation is commutative and associative, so the order of the identifiers does not change the fold of the whole list.

## Why it matters

A counter for every identifier finds the one whose count is 1. The counter grows with the number of distinct identifiers. The list may hold a hundred thousand entries. The assignment asks for one pass and a fixed amount of extra memory.

The running XOR is that scan. Start at 0. Fold each identifier in with XOR. Every pair meets itself and contributes 0. Folding 0 changes nothing. The value that remains is the identifier that had no partner.

A running sum cannot cancel a pair. Each doubled identifier would add twice, and the lone identifier would sit inside a total that still contains those doubles. Canceling a pair requires an operation that undoes itself. XOR is that operation. A third copy of an identifier would survive after one pair had canceled, and it would mix with the lone identifier. The frequency rule is two copies, which is why the fold is exact.

## How it is used

A parity word in a protocol folds every packet identifier with XOR. A packet observed twice drops out. A packet observed once remains, and the receiver can name the transmission that lacked its twin.

A scrubber of two disk mirrors folds each block identifier it sees. Blocks seen on both mirrors cancel. The fold is the block seen on only one mirror.

A roll call where every person except one is paired uses the same fold. The unpaired badge is the XOR of every badge number.

## On this kata

The invariant is the running XOR. It equals the XOR of every identifier read so far. The step reads the next identifier and replaces the running value with the XOR of that value and the identifier.

Start from 0. On `[7, 3, 5, 3, 7]` the two 7s cancel and the two 3s cancel, and 5 remains. On `[0, 0, 8]` the two zeros leave 0, and XOR with 8 leaves 8. On `[4]` the fold of 0 with 4 is 4.

One pass touches each identifier once. The extra memory is the running integer.

## Check

Why does the running XOR of `[0, 0, 8]` equal 8?

[The drill](../../../lessons/the-drill.md)
