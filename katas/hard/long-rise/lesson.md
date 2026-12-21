# Lesson: Long rise

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Patience sorting keeps one tails list. Each tail is the smallest value that currently ends a strictly increasing subsequence of that length. The list of tails stays sorted, so each value is placed by binary search.

## Why it matters

The square scan is correct and too slow at this bound. One binary search per value keeps the same length inside n log n.

## How it is used

A score sequence, a version timeline, and a hand of cards where you want the longest rising pile all ask for this length when the input is too long for a square scan.

## On this kata

On `[10, 9, 2, 5, 3, 7, 101, 18]` the tails become `[10]`, then `[9]`, then `[2]`, then `[2, 5]`, then `[2, 3]`, then `[2, 3, 7]`, then `[2, 3, 7, 101]`, then `[2, 3, 7, 18]`. The length is 4. The tails are not themselves the subsequence you would print.

## Check

Why do the three equal 7s leave the tails list at length 1 instead of 3?

[The drill](../../../lessons/the-drill.md)
