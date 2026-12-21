# Walkthrough: Digit words

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: every phone word, sorted. An empty digit string is `[]`.

### Gotchas

- Returning `[""]` for an empty string invents a word. The contract wants no words.
- Giving `7` only `pqr` drops `s`. The 7 key has four letters.

## 2. The solutions

### Slow version

Build the menus and use nested loops when you know the length. That does not extend to a digit string of unknown length. Recursion is the same product with one loop per digit.

### Insight

Map each digit to its letters in alphabetical order. Walk the digit string. Choose one letter, append it, and recurse. At the end, join the letters into a word. Because each menu is sorted and you try them left to right, the words come out sorted.

### Walk `23`

- `a` with `d`, `e`, `f`.
- `b` with `d`, `e`, `f`.
- `c` with `d`, `e`, `f`.
- Nine words, already sorted.

### Cost

Proportional to the number of words times the number of digits.

## 3. The code

```python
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
```

## Follow-ups

What does `9` return?

How would you stop early if the caller only wanted words that are in a dictionary?
