def queue_rebuild(people: list[list[int]]) -> list[list[int]]:
    # Taller people are already seated, so in_front is the insert index.
    ordered = sorted((person[:] for person in people), key=lambda person: (-person[0], person[1]))
    queue = []
    for person in ordered:
        queue.insert(person[1], person)
    return queue
