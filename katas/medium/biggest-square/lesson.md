# Lesson: Biggest square

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Each one stores the side of the largest solid square whose bottom-right corner is that cell. That side is one more than the minimum of the three cells above, left, and diagonal.

## Why it matters

Checking every possible square restarts from scratch. The three neighbors already summarize every square that could grow into this corner.

## How it is used

A mask of usable pixels, a farm plot of fertile cells, and a seating block that must be square all want the largest solid block, reported as an area.

## On this kata

On the sample, the bottom-right cluster grows to side 2, and `2 * 2` is 4. The tall left column never sees a one to its left, so its side stays 1. `[["0"]]` never updates the side, so the area is 0. `[["1"]]` is a square of side 1 and area 1.

## Check

Why does a column of ones not produce an area equal to its height?

[The drill](../../../lessons/the-drill.md)
