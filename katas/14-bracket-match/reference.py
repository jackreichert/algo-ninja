def brackets_match(text: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    openers: list[str] = []
    for char in text:
        if char in "([{":
            openers.append(char)
            continue
        if char not in pairs or not openers or openers.pop() != pairs[char]:
            return False
    return not openers
