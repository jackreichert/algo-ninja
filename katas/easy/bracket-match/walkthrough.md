# Walkthrough: Bracket match

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Whether brackets nest and close correctly. Only `()[]{}` are legal. The empty string is balanced.

### Gotchas

- One counter for all three types. `([)]` keeps the counts legal and the nesting wrong.
- Forgetting the final empty-stack check. `"("` would look finished.
- Popping an empty stack on a leading closer.
- Treating other characters as ignorable. This prompt says they are not brackets, so they fail the string.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Repeatedly delete `()`, `[]`, and `{}` until none remain. If the string is empty, it matched. That is correct and does more work than a scan. It also makes the "most recent opener" idea harder to say out loud.

### Insight

Push openers. On a closer, it must equal the most recent opener still unmatched. Pop that opener. If the stack is empty, or the top is a different bracket, the string fails.

At the end the stack must be empty. A leftover opener was never closed.

Any other character fails immediately.

### Walk `"([]){}"`

- Push `(`, push `[`.
- `]` matches `[`. Pop.
- `)` matches `(`. Pop.
- Push `{`. `}` matches it. Pop.
- The stack is empty. Match.

`"([)]"` pushes `(` and `[`. The next closer is `)`, which does not match `[`. Fail.

### Cost

- Time: O(n).
- Memory: O(n) for the stack, in the worst case of all openers.

## 3. The code

Write this version on the sheet.

### Best solution

```python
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
```

This is the same code as `reference.py`.

## Follow-ups

- Ignore letters and spaces, and only score the brackets. Skip those characters instead of failing.
- Return the index of the first mismatch. Return that index instead of `False`, and return the length when an opener is left over.
- A language with strings and quotes. You need a mode, not just a stack: inside a string, brackets do not count, and an escaped quote does not end the string.

## Close the interview

"I push openers. A closer has to match the top of the stack. Anything else, or a closer with no opener, fails. At the end the stack has to be empty."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
