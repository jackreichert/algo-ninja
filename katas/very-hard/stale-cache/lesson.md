# Lesson: Stale cache

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Each key stores a value and a use count. Keys with the same count sit in an ordered bucket. The front of the lowest bucket is the next eviction.

## Why it matters

A plain recent-key list evicts a hot key that happens to be old. Frequency keeps the hot key, and the order inside a count keeps the tie rule fair.

## How it is used

A small page cache, a connection pool that prefers busy clients, and a symbol table with a hard slot limit all evict the stale entry first.

## On this kata

Capacity is 2. `put a` and `put b` both have count 1, with `a` older. `get a` raises `a` to 2. `put c` evicts `b`. `get c` raises `c` to 2, tied with `a`, but `a` is the older of that tie. `put d` evicts `a`.

## Check

After `get("a")` in the example, why does `put("c", 3)` remove `b` instead of `a`?

[The drill](../../../lessons/the-drill.md)
