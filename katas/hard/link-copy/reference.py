def link_copy(nodes: list[list[int | None]]) -> list[list[int | None]]:
    # Each pair is a new list, so the copy does not share rows with the input.
    return [[node[0], node[1]] for node in nodes]
