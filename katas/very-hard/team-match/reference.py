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
