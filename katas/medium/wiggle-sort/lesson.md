# Lesson: Wiggle sort

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The required wiggle is a weave of two reversed halves of a sorted copy. Even seats get the small half. Odd seats get the large half.

## Why it matters

Many lists wiggle. The contract names one of them so the result is unique even when duplicates would allow several answers.

## How it is used

A display that must alternate low and high seats, with a specified tie order, uses this weave.

## On this kata

On `[1, 5, 1, 1, 6, 4]` the sorted halves reverse into `[1, 1, 1]` and `[6, 5, 4]`, and the weave is `[1, 6, 1, 5, 1, 4]`. On `[1, 3, 2, 2, 3, 1]` the halves `[1, 1, 2]` and `[2, 3, 3]` reverse into `[2, 1, 1]` and `[3, 3, 2]`, and the weave is `[2, 3, 1, 3, 1, 2]`. `[1]` is only a small half.

## Check

On `[1, 3, 2, 2, 3, 1]`, why is the first value `2` rather than `1`?

[The drill](../../../lessons/the-drill.md)
