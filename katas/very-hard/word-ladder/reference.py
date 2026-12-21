def word_ladder(begin: str, end: str, words: list[str]) -> int:
    bank = set(words)
    if end not in bank:
        return 0
    if begin == end:
        return 1
    letters = "abcdefghijklmnopqrstuvwxyz"
    seen = {begin}
    queue = [(begin, 1)]
    head = 0
    while head < len(queue):
        word, dist = queue[head]
        head += 1
        chars = list(word)
        for index in range(len(chars)):
            saved = chars[index]
            for letter in letters:
                if letter == saved:
                    continue
                chars[index] = letter
                nxt = "".join(chars)
                if nxt not in bank or nxt in seen:
                    continue
                if nxt == end:
                    return dist + 1
                seen.add(nxt)
                queue.append((nxt, dist + 1))
            chars[index] = saved
    return 0
