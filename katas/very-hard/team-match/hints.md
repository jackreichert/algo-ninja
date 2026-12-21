# Hints

## 1

Build a list of tasks for each person. A task with two interested people can still be given to only one of them.

## 2

Assigning the first free task and never revisiting it fails when that person had another task and the next person did not.

## 3

The move is a matching search. Depth-first search tries to free a task by moving its current person onto another task. Count the people who find a task.
