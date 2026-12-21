def digit_words(digits: str) -> list[str]:
    if digits == "":
        return []
    letters = {
        "2": "abc",
        "3": "def",
        "4": "ghi",
        "5": "jkl",
        "6": "mno",
        "7": "pqrs",
        "8": "tuv",
        "9": "wxyz",
    }
    words: list[str] = []
    path: list[str] = []

    def walk(place: int) -> None:
        if place == len(digits):
            words.append("".join(path))
            return
        for char in letters[digits[place]]:
            path.append(char)
            walk(place + 1)
            path.pop()

    walk(0)
    return words
