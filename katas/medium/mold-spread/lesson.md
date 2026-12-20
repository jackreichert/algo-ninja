# Lesson: Mold spread

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The grid holds three kinds of cells. An empty cell is 0, a fresh cell is 1, and a ripe cell is 2. Time moves in minutes. At the start of a minute, every cell that is already ripe affects its neighbors above, below, left, and right. Every fresh neighbor of any of those ripe cells ripens together at the end of that minute. A cell that ripens this minute begins to spread on the next minute. Empty cells stay empty and block the spread.

The elapsed time is the minute when the last fresh cell ripens. If no sequence of side steps joins a fresh cell to a ripe cell, the spread cannot finish.

## Why it matters

A walk from one ripe cell misses the others. The minute a fresh cell ripens is its distance to the nearest ripe cell. A separate search from each ripe cell repeats the same neighbors.

One breadth-first search can start from every ripe cell. The queue begins with all of them at minute 0. Each wave is one minute. The first time a fresh cell is reached is the earliest minute it can ripen. A cell that spread in the same minute it ripened would finish early. The contract delays that spread until the next minute.

## How it is used

A warehouse asks when the last good crate spoils if bad crates ruin the crates that share a side. A rumor crosses to the four adjacent desks each day. A fire reaches neighboring open rooms in the same waves, and a blocked cell is a fire break.

## On this kata

Reject a plan whose rows differ in length, or whose cells hold anything other than 0, 1, or 2. Leave the caller's grid unchanged. Count the fresh cells, and queue every ripe cell at minute 0. If the fresh count is already zero, the answer is 0. That includes an empty grid.

Process the queue in waves, or store the minute with each queued cell. A ripe cell at minute t offers its four neighbors. A neighbor that is fresh becomes ripe at minute t + 1, leaves the fresh count, and joins the queue. A neighbor that is empty, already ripe, or off the grid is skipped. The answer is the largest minute assigned. If the queue ends and a fresh cell remains, return -1.

On `[[2, 1], [1, 1]]` the corner 2 reaches its right neighbor and its lower neighbor in minute 1. The far fresh cell shares a side with those new ripe cells, so it ripens in minute 2. The result is 2. On `[[2, 1, 0], [1, 0, 1]]` the last 1 is separated by empty cells from every cell that can ripen, so the result is -1. On `[[0, 2]]` there is no fresh cell, so the result is 0.

Each cell is queued at most once. The time is linear in the number of cells.

## Check

On `[[2, 1], [1, 1]]`, why does the bottom-right fresh cell wait until minute 2?

[The drill](../../../lessons/the-drill.md)
