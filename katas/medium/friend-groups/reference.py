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
