# Lesson: Grid distance

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A floor plan is a grid of cells. Each step moves to a neighbor above, below, left, or right. A walk is a sequence of those steps that stays inside the plan and never steps on a wall. The distance from the start to the exit is the number of steps in a shortest walk. The step that lands on the exit counts. Every step has cost 1.

Breadth-first search finds that distance on a grid of equal steps. It explores cells in order of their distance from the start. The first time the search reaches the exit, the number of steps used is the minimum. A later route to the same cell cannot be shorter.

## Why it matters

A depth-first walk follows one route to the end before it tries another. The first time it reaches the exit, that route may detour. Equal step costs make the extra bookkeeping unnecessary. A queue tries the shorter prefixes first.

Subtracting the row and column of the exit also fails. A wall forces a detour, and a wall can cut the plan so that no walk exists. Distance here is a walk around obstacles.

## How it is used

A warehouse robot asks how many moves reach the dock. A game map asks for the cheapest route when every tile costs the same. A wiring grid asks how many hops join two pads around blocked cells.

## On this kata

Reject the plan before any search. An empty plan, rows of unequal length, a symbol other than `S`, `E`, `.`, or `#`, or any count of starts and exits other than one of each, is an error. Leave the plan unchanged, so the search records visited cells in a separate table.

Put the start on a queue at distance 0, and mark a cell when it is queued. While the queue is not empty, take the front cell. If it is the exit, return its distance. Otherwise consider the four neighbors. Skip a neighbor that lies off the plan, sits on `#`, or was already queued. Each remaining neighbor joins the queue at a distance one greater. A second route to a queued cell cannot be shorter.

If the queue empties without the exit, no walk exists and the result is nothing.

On `["S.", ".#", ".E"]` the shortest walk steps down, down, and right. The result is 3. A first step to the right reaches a cell whose downward neighbor is a wall. On one row, `S#E` has no walk, so the result is nothing. On one row, `SE` is one step.

Each cell is queued at most once, so the time is linear in the number of cells. The queue holds one frontier of the search.

## Check

On `["S.", ".#", ".E"]`, which three steps produce the distance 3?

[The drill](../../../lessons/the-drill.md)
