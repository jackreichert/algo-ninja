# Lesson: Chain map

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A map associates keys with values. This map uses string keys and integer values. It starts empty. Put adds a key or replaces that key's value. A replacement leaves the size unchanged. Get returns the stored value. Delete removes the key and its value. Has reports whether the key is present. Size is the number of distinct keys. The empty string is a valid key. Get and delete on a missing key raise.

A hash function turns a key into an integer from its characters. A bucket is one slot in a list of buckets. The bucket is the remainder of that integer divided by the number of buckets. Two keys collide when they select the same bucket. Lookup still compares the full key, so the keys stay independent. The pairs in one bucket form a chain.

You choose the starting number of buckets. When the keys outgrow that list, allocate more buckets and place every existing pair again under the new length. Growth keeps the chains short.

## Why it matters

One chain of every pair finds a key by walking the whole map. The cost grows with the number of keys. Inserting into a sorted array of pairs still shifts a long tail.

Hashing jumps to one bucket, and the walk is that bucket's chain. Short chains make each operation constant work on average. A collision lengthens a chain. The key is found by comparing spellings. If every key lands in one bucket, lookup walks the whole map again. Growth helps when the hash spreads the keys, and it drops no pair.

## How it is used

A compiler's symbol table maps a name to its record. Two names that hash together keep separate records. The chain is searched by the spelling.

A cache maps a key to a stored response. Replacing an existing key updates the response and leaves the size unchanged. A word counter does the same with integers: the first sighting adds a key, and the next sighting replaces the integer. The empty string is a legal key.

## On this kata

The invariant is one entry per key, in the chain selected by its current hash, with size equal to the number of keys. Put hashes the key, walks that chain, and either replaces the value or appends a pair and increases the size. Get and has walk the same chain. A missing key raises on get and on delete. Delete removes the pair and decreases the size.

After put of `"a"` to 1 and `"b"` to 2, get of `"a"` returns 1. Put of `"a"` to 3 changes that result to 3, and the size stays 2. Delete of `"b"` makes has of `"b"` false, and the size is 1.

When the keys outgrow the buckets, place every pair into a longer list. Average time stays constant when the hash spreads keys. One bucket for every key is the slow case.

## Check

After put of `"a"` to 1, put of `"b"` to 2, and put of `"a"` to 3, what does get of `"a"` return, and what is the size?

[The drill](../../../lessons/the-drill.md)
