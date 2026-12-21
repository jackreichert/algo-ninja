def straight_hand(hand: list[int], width: int) -> bool:
    if len(hand) % width != 0:
        return False
    counts: dict[int, int] = {}
    for card in hand:
        counts[card] = counts.get(card, 0) + 1
    for start in sorted(counts):
        need = counts[start]
        if need == 0:
            continue
        for offset in range(width):
            card = start + offset
            have = counts.get(card, 0)
            if have < need:
                return False
            counts[card] = have - need
    return True
