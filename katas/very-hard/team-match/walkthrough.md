# Walkthrough: Team match

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the size of a maximum set of person-task pairs with no shared endpoint.

### Gotchas

- Counting edges, or counting people who have any edge, double-books a task.
- Keeping the first free task forever blocks a later person who had no alternate.

## 2. The solutions

### Slow version

Try every subset of edges and keep the largest subset whose people and tasks are unique. That is correct and exponential.

### Insight

Walk the people. For each person, search for a task that is free or whose current owner can be moved to a different task. A seen list stops the search from looping. Each successful search adds one to the matching.

### Walk `[[0, 0], [0, 1], [1, 0]]`

- Person 0 takes task 0.
- Person 1 wants task 0. Person 0 still has task 1, so person 0 moves.
- Both people are matched.

### Cost

Each person scans tasks, and a successful match examines each edge again. Fine for a hundred people.

## 3. The code

```python
def team_match(left: int, right: int, edges: list[list[int]]) -> int:
    # A taken task can move to another person when a later person needs it.
    graph: list[list[int]] = [[] for _ in range(left)]
    for person, task in edges:
        graph[person].append(task)
    match_task = [-1] * right

    def search(person: int, seen: list[bool]) -> bool:
        for task in graph[person]:
            if seen[task]:
                continue
            seen[task] = True
            owner = match_task[task]
            if owner == -1 or search(owner, seen):
                match_task[task] = person
                return True
        return False

    total = 0
    for person in range(left):
        if search(person, [False] * right):
            total += 1
    return total
```

## Follow-ups

What do you return besides the count if the caller wants one actual pairing?

How does the search change if one person is allowed two tasks and everyone else is allowed one?
