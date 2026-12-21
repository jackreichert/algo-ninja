def egg_trials(eggs: int, floors: int) -> int:
    # covered[e] is how many floors e eggs can settle in the current number of trials.
    if floors <= 0 or eggs <= 0:
        return 0
    covered = [0] * (eggs + 1)
    moves = 0
    while covered[eggs] < floors:
        moves += 1
        for count in range(eggs, 0, -1):
            nxt = covered[count] + covered[count - 1] + 1
            covered[count] = floors if nxt > floors else nxt
    return moves
