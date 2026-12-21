# Lesson: Tree width

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The width through a node is the number of edges down its left side plus the number down its right side. The tree width is the largest of those bends.

## Why it matters

Any path between two nodes has a highest node. Measuring both sides at every node finds that highest bend without listing paths.

## How it is used

The longest chain of reports in an org tree, the longest route in a binary network, and the diameter of a hierarchy all count edges this way.

## On this kata

On the sample, leaf `4` and leaf `5` each contribute one edge up to `2`, so the bend at `2` is 2. Node `3` contributes one edge up to `1`, and the deeper side under `1` is 2, so the bend at `1` is 3. That is the width.

## Check

Why is a single node 0 rather than 1?

[The drill](../../../lessons/the-drill.md)
