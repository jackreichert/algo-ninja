# Walkthrough: Friend groups

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the number of connected groups, isolates included.

### Gotchas

- Returning 0 for no bonds forgets that each person is a group.
- Counting bonds instead of roots returns 3 for the sample. The contract wants groups, which is 2.

## 2. The solutions

### Slow version

Walk the graph from every unvisited person and add one group per walk. That is a fine component count. Union find is the sibling structure the kata is practicing.

### Insight

Parent pointers start as identity. Find follows parents and compresses the path. Union links two different roots. The number of people who are their own parent at the end is the number of groups.

### Walk 5 people, bonds `0-1`, `1-2`, `3-4`

- Join 0 and 1. Join that root with 2.
- Join 3 and 4.
- Roots: one for `{0, 1, 2}` and one for `{3, 4}`. Answer 2.

### Cost

Almost one step per person and bond, with path compression.

## 3. The code

```python
def friend_groups(people: int, bonds: list[list[int]]) -> int:
    parent = list(range(people))

    def find(person: int) -> int:
        while parent[person] != person:
            parent[person] = parent[parent[person]]
            person = parent[person]
        return person

    for left, right in bonds:
        root_left = find(left)
        root_right = find(right)
        if root_left != root_right:
            parent[root_right] = root_left
    return sum(1 for person in range(people) if find(person) == person)
```

## Follow-ups

What do you change to return the size of each group?

How do you detect that a new bond is the extra road, kata 59, rather than a join?
