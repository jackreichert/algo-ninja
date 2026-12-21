# Lesson: Gate times

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Start from every gate at distance 0. Each step writes one more than the room you came from into a still-empty neighbor.

## Why it matters

Searching from each room back to a gate repeats the same corridors. One wave from all gates writes each room once.

## How it is used

Nearest exit signs, distance to the closest open register, and a dungeon map of gates all fill rooms this way.

## On this kata

The only gate is at row 0, column 1. Its open neighbors become 1: the room to the left and the room below. From those, the two bottom corners become 2. The wall is never entered.

## Check

Why does the bottom-left room become 2 rather than 1?

[The drill](../../../lessons/the-drill.md)
