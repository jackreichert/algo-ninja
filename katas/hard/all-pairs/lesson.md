# Lesson: All pairs

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Floyd-Warshall lets every city take a turn as the highest middle index. A pair improves when the path through that middle is shorter than the path it already has.

## Why it matters

Running a one-source search from every city also works, and it is clumsier once weights are negative and the matrix is already dense. One triple loop covers every pair.

## How it is used

A fare table between every station, a latency chart for every service pair, and a road atlas of driving times all want the whole matrix, not one origin.

## On this kata

On the sample, middle city 1 joins the edge 0 to 1 (weight 3) with the edge 1 to 2 (weight 1). The missing 0 to 2 becomes 4. Middle city 0 and middle city 2 do not open a way back to an earlier city, so those `None` cells remain.

## Check

Why does the cell from city 2 to city 0 stay `None` after every middle has been tried?

[The drill](../../../lessons/the-drill.md)
