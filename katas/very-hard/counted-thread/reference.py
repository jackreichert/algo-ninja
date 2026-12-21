def counted_thread(text: str, word: str) -> int:
    # Walk the word from the end so one text letter updates every match once.
    if word == "":
        return 1
    ways = [0] * (len(word) + 1)
    ways[0] = 1
    for char in text:
        for index in range(len(word), 0, -1):
            if word[index - 1] == char:
                ways[index] += ways[index - 1]
    return ways[-1]
