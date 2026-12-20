# Lesson: Maybe set

This lesson explains the idea. It does not show the moves that pass the tests.

## What it is

A maybe-set is a membership table with a fixed budget of slots. Adding a string marks a few of those slots. A query looks at the same slots. If every one of them is marked, the string might be present. If any one is unmarked, the string was never added.

A false positive says an unseen string might be present. A false negative says an added string is absent. This table allows false positives and forbids false negatives. It does not store the strings. Its memory is the slots chosen at creation.

## Why it matters

A hash set stores every string and answers exactly. Its memory grows with the strings and their lengths. The contract refuses that growth. Memory stays proportional to the slot count.

An exact bit for every possible string is impossible, because the strings are unbounded and the slot count is fixed. Different strings share slots. An unseen string can find every slot it cares about already marked, and the query answers true. That sharing is the false positive. The marks of a string that was added stay set, so the same sharing cannot hide it.

Clearing a slot when a second string arrives could erase the only evidence of an earlier string. That erasure would be a false negative. Repeated addition of the same string changes nothing, because its marks are already set.

## How it is used

A database asks whether a key is worth a disk read. False skips the read. True sends the key to the exact structure on disk. A false positive costs one extra read. A false negative would hide a row.

A spell checker holds a large dictionary in a small table. False means the word is absent. True sends the word to a slower exact check.

A router holds a block list in a fixed block of slots. A source that is definitely absent skips inspection. A source that might be listed is inspected in full.

## On this kata

Fewer than one slot is an error. A non-string argument is an error. A new table starts with every slot unset.

Adding records the string. Adding it again has the same effect as once. A query does not change the table. Every added string must be reported present. An unseen string may be reported present or absent.

On a fresh table of 32 slots, a query for maple is false. After maple is added, the query is true. A table of one slot has nowhere else to write. After any addition, every string is reported present. The answers on the unseen strings are false positives. The added string is still reported present.

Each addition and each query takes time proportional to the length of its string. Memory stays proportional to the number of slots.

## Check

A table has one slot, and you add one string. What does a query say about a different string, and what is that answer called?

[The drill](../../../lessons/the-drill.md)
