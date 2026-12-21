def word_break(text: str, words: list[str]) -> bool:
    # A true cell means some earlier split reached this index.
    word_set = set(words)
    reachable = [False] * (len(text) + 1)
    reachable[0] = True
    for end in range(1, len(text) + 1):
        for start in range(end):
            if reachable[start] and text[start:end] in word_set:
                reachable[end] = True
                break
    return reachable[-1]
