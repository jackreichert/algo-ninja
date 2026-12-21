# Walkthrough: Digit ways

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: how many ways to split the whole digit string into letters from 1 through 26.

### Gotchas

- Counting `0` as a letter makes `06` look possible. It is not.
- `27` is two letters, 2 and 7, not one letter. A pair above 26 does not get a second choice.

## 2. The solutions

### Slow version

Recurse from the front, trying one digit and, when legal, two digits. That is correct and it repeats suffixes.

### Insight

Fill an array from the end. A non-zero digit takes the ways of the suffix after one character. If the next two digits form 10 through 26, add the ways of the suffix after those two.

### Walk `226`

- The empty suffix has 1 way.
- `6` has 1. `26` has 2. `226` has 3.

### Cost

One pass, one array of the length plus one.

## 3. The code

```python
def digit_ways(digits: str) -> int:
    # A zero cannot start a letter. A pair counts only when it is 10 through 26.
    if digits == "":
        return 1
    ways = [0] * (len(digits) + 1)
    ways[-1] = 1
    for index in range(len(digits) - 1, -1, -1):
        if digits[index] == "0":
            continue
        ways[index] = ways[index + 1]
        if index + 1 < len(digits) and int(digits[index : index + 2]) <= 26:
            ways[index] += ways[index + 2]
    return ways[0]
```

## Follow-ups

What do you return if the caller wants the decodings themselves, not the count?

How does the pair test change if the alphabet stopped at 19 instead of 26?
