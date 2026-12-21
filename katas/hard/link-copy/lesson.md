# Lesson: Link copy

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A deep copy of this shape is a new list of new pairs. The random index stays a number because both lists use the same positions.

## Why it matters

Sharing an inner list looks equal in a comparison and then fails the moment the caller edits a value. The contract is about identity, not only about the numbers.

## How it is used

Snapshotting a playlist where each track points at another track by slot, cloning a graph stored as records, and duplicating a document with index links all need new rows.

## On this kata

The sample's second node stores 13 and index 0, which names the node whose value is 7. The copy stores 13 and 0 as well. After the copy, setting the input's first value to 99 leaves the copy's first value at 7, because that pair was not the input's pair.

## Check

Why would `nodes[:]` pass an equality test and still fail this kata?

[The drill](../../../lessons/the-drill.md)
