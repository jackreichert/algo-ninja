def lone_signal(signals: list[int]) -> int:
    if not signals:
        raise ValueError("empty")
    folded = 0
    for signal in signals:
        # A pair cancels, because x ^ x is 0. The lone id is what remains.
        folded ^= signal
    return folded
