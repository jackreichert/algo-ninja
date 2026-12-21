# Lesson: Bridge roads

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Discovery time and a low link tell you whether a subtree has a path around the edge that entered it. If it does not, that edge is a bridge.

## Why it matters

Removing every edge and searching is correct and repeats the whole graph. One depth walk reads the answer off the low links.

## How it is used

Finding a single road whose closure splits a town network, a critical network cable, and a bridge in an undirected graph all use this stamp.

## On this kata

From 0 the walk covers the triangle and sees a back edge, so `0-1`, `1-2`, and `2-0` are not bridges. Town 3 is reached only through `1-3`, and nothing from 3 reaches back to 1. The pair is `[1, 3]`.

## Check

Why are two copies of the road `0-1` not a bridge?

[The drill](../../../lessons/the-drill.md)
