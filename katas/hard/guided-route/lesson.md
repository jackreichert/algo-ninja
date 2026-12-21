# Lesson: Guided route

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A guided route is a minimum-cost walk from S to E on a rectangular floor. A step moves up, down, left, or right and pays the entry cost of its destination. A dot costs 1. A digit from 2 through 9 costs that digit. E costs 1. A wall, #, cannot be entered. You begin on S at cost 0 and do not step on S again.

The search is A*. It orders a partial walk by the cost so far plus an estimate of what remains. The estimate is the Manhattan distance to E: the absolute row gap plus the absolute column gap.

## Why it matters

Breadth-first search treats every step as equal. Here a 9 costs more than several open cells. Dijkstra finds the true minimum and also spends time on cheap cells that walk away from E.

Manhattan distance never exceeds the true remaining cost. Every step changes the row or the column by one, and every cell you may enter costs at least 1, so the estimate is admissible. The first time E leaves the frontier, its cost so far is the minimum. A step of cost 0 could leave the true remainder below the estimate, and that first pop of E could be wrong.

## How it is used

A game moves a character across terrain. Open ground costs 1, a digit is slower ground, and walls block the way. The estimate aims the search at the exit.

A warehouse robot uses the same four steps. Manhattan distance is the walk it would take with no wall and no costly tile in the way.

## On this kata

Reject an empty plan, an empty row, unequal rows, a strange cell, or a plan without exactly one S and one E. Do not change the plan. If E is unreachable, return none.

Let g be the cost so far, and let f be g plus the Manhattan distance to E. A min-heap orders cells by f. Push S with g equal to 0. Pop the smallest f. The first time you pop E, return that g. A neighbor outside the plan, a wall, or S is skipped. Its candidate g is the current g plus its entry cost. If that candidate is strictly better than any g recorded there, record it and push the neighbor.

A popped cell's g is the cheapest cost from S to that cell, because the estimate is admissible and every entry cost is positive. Stop when E is popped. Pushing E only records a candidate.

On rows S.9 and .2E, down, right, right pays 1, then 2, then 1, totaling 4. The top walk pays 1, then 9, then 1, totaling 11. On rows S.9E and .... the top walk costs 11 and the cheapest walk costs 5. The plan SE costs 1. The plan S#E has no walk. The plan S2E costs 3.

A cell is pushed again only when a strictly cheaper g appears.

## Check

On the plan with rows S.9 and .2E, which three entry costs add to the minimum, and what is their total?

[The drill](../../../lessons/the-drill.md)
