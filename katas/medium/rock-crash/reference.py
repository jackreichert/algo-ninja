def rock_crash(rocks: list[int]) -> list[int]:
    survived: list[int] = []
    for rock in rocks:
        alive = True
        while alive and rock < 0 and survived and survived[-1] > 0:
            if survived[-1] < -rock:
                survived.pop()
                continue
            if survived[-1] == -rock:
                survived.pop()
            alive = False
        if alive:
            survived.append(rock)
    return survived
