# Walkthrough: Needle scan

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The first code-point index of the needle, or -1. An empty needle is at index 0.

### Gotchas

- Restarting the needle at zero after every mismatch. A needle like `aa` inside `aaa` then skips a real start.
- Returning a code-unit index in JavaScript. Spread the string into code points first.
- Forgetting that the empty needle occurs at 0, including when the haystack is also empty.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Try every start in the haystack and compare the needle from there. That is correct and can be quadratic when both strings are long runs of one character.

### Insight

Build the border of the needle: for each prefix, the longest proper prefix that is also a suffix. While scanning, a mismatch jumps the matched length to that border. The haystack index never moves backward.

### Walk

Haystack `abcabca`, needle `bca`. The match starts at index 1. Needle `aa` in haystack `aaa` matches at 0, and the border lets a later search see the overlapping second start without rereading.

### Cost

- Time: O(len(haystack) + len(needle)).
- Memory: O(len(needle)) for the border.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def needle_scan(haystack: str, needle: str) -> int:
    if needle == "":
        return 0
    border = [0] * len(needle)
    length = 0
    for index in range(1, len(needle)):
        while length and needle[index] != needle[length]:
            length = border[length - 1]
        if needle[index] == needle[length]:
            length += 1
        border[index] = length
    matched = 0
    for index, char in enumerate(haystack):
        while matched and char != needle[matched]:
            # The border is the longest prefix that is also this suffix. Fall back to it, not to zero.
            matched = border[matched - 1]
        if char == needle[matched]:
            matched += 1
        if matched == len(needle):
            return index - matched + 1
    return -1
```

This is the same code as `reference.py`.

## Follow-ups

- Return every start, not only the first. After a match, set the matched length to the border of the whole needle and keep scanning.
- A rolling hash instead of the border. Say what you do when the hashes match and the characters do not.

## Close the interview

"I build the border of the needle, the longest prefix that is also a suffix. On a mismatch I fall back to that border, and the haystack index only moves forward."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
