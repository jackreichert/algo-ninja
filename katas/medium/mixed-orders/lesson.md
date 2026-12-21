# Lesson: Mixed orders

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Backtracking builds one arrangement by choosing unused indexes. A sorted copy lets equal values sit together so a duplicate branch can be skipped.

## Why it matters

Distinct permutations are a small set when the values really differ. Repeats would otherwise print the same list once for every way to swap the copies.

## How it is used

A password generator that must show each distinct shuffle once, a seating chart with identical seats, and a test list that should not print the same order twice all have this shape.

## On this kata

On `[1, 1, 2]` the sorted copy is the same list. The first arrangement takes 1, then the other 1, then 2. The next takes 1, then 2, then the remaining 1. The last takes 2 first. The swap of the two 1s never opens a fourth list.

## Check

Why is `[1, 2, 1]` present once, even though either 1 could have been chosen first?

[The drill](../../../lessons/the-drill.md)
