# Walkthrough: Maybe set

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

A fixed table of bits. Added strings always report yes. A yes may still be wrong. A no is certain. The two mixes are part of the contract.

### Gotchas

- Storing the strings in a hash set. That never says yes by mistake, and it is a different structure.
- Using a language's ordinary string hash without the 32-bit mask. Python and JavaScript then disagree.
- Treating a set bit as proof. The prompt allows a false yes.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Keep every added string in a list and scan it. That answers exactly, uses memory for every character, and is the structure this table is refusing.

### Insight

Two bit positions per string are enough for 'definitely no' and 'maybe'. The mixes are fixed so a Python sheet and a JavaScript sheet set the same slots.

### Walk

One slot. Add `"pine"`. Both mixes land in that only slot, so it is set. `"oak"` reads the same slot and reports yes. Thirty-two slots. Before any add, `"maple"` reads two clear slots and reports no. After the add, both of its slots are set.

### Cost

- Time: O(length) per add and per query.
- Memory: O(bits). The strings are not stored.

## 3. The code

Write this version on the sheet.

### Best solution

```python
class MaybeSet:
    def __init__(self, bits: int) -> None:
        if type(bits) is not int or bits < 1:
            raise ValueError("bits")
        self.bits = bits
        self.slots = [False] * bits

    def _indexes(self, text: str) -> tuple[int, int]:
        if not isinstance(text, str):
            raise ValueError("text")
        h1 = 2166136261
        h2 = 0
        for char in text:
            code = ord(char)
            h1 = ((h1 ^ code) * 16777619) & 0xFFFFFFFF
            h2 = (h2 * 131 + code) & 0xFFFFFFFF
        return h1 % self.bits, h2 % self.bits

    def add(self, text: str) -> None:
        left, right = self._indexes(text)
        self.slots[left] = True
        self.slots[right] = True

    def might_contain(self, text: str) -> bool:
        left, right = self._indexes(text)
        # A clear slot means this text was never added. A set slot only means some text hashed there.
        return self.slots[left] and self.slots[right]
```

This is the same code as `reference.py`.

## Follow-ups

- A third mix lowers the chance of a false yes. The false no stays impossible. Say why.
- The table must forget a string. A single shared bit cannot be cleared. What would you count instead of a bit?

## Close the interview

"I set two slots from two 32-bit mixes. A query is yes only when both slots are set, and a set slot can belong to some other string."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
