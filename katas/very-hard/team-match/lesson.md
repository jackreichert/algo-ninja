# Lesson: Team match

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A matching pairs people to tasks so no person and no task is used twice. The size is how many pairs you can keep at once.

## Why it matters

A greedy grab is not a matching algorithm. The first free task can be the only task a later person can do, and the earlier person may have had a spare.

## How it is used

Assigning mentors to shifts, workers to machines, and applicants to interview slots all ask for the largest set of pairs with no double booking.

## On this kata

On two people and edges `[[0, 0], [0, 1], [1, 0]]`, person 0 might take task 0 first. Person 1 also needs task 0. The search moves person 0 onto task 1 and gives task 0 to person 1. The matching is 2. If person 0 never gives the task back, the count stays 1.

## Check

Why is `team_match(2, 2, [[0, 0], [1, 0]])` equal to 1 even though two edges leave those people?

[The drill](../../../lessons/the-drill.md)
