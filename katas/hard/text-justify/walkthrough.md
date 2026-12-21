# Walkthrough: Text justify

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: exact-width lines, extra spaces on the left gaps, last line left-aligned.

### Gotchas

- Fully justifying the last line spreads spaces between `do` and nothing else, or between the last words, instead of parking them at the end.
- Giving the remainder to the right gaps swaps `"example  of text"` into a different line of the same length.

## 2. The solutions

### Slow version

Try every split of the word list into rows and score the ones that fit. The greedy fit is the only one that matches the contract, so the search is wasted.

### Insight

Take words until the next word would pass `width` even with a single separating space. For a middle row with two or more words, let `spaces = width - total letters` and `gaps = words - 1`. Each gap gets `spaces // gaps` spaces, and the first `spaces % gaps` gaps get one more. A last row or a one-word row is joined by single spaces and padded on the right.

### Walk the first paragraph

- `This is an` has 8 letters and 8 spaces. Two gaps get 4 each.
- `example of text` has 13 letters and 3 spaces. The left gap gets 2.
- The last word is padded to 16.

### Cost

Each word is packed once. Building the lines is proportional to the total width times the number of lines.

## 3. The code

```python
def text_justify(words: list[str], width: int) -> list[str]:
    # Left gaps take the remainder. The last line keeps its spare spaces at the end.
    lines = []
    index = 0
    count_words = len(words)
    while index < count_words:
        end = index
        used = 0
        while end < count_words:
            need = len(words[end]) if end == index else len(words[end]) + 1
            if used + need > width:
                break
            used += need
            end += 1
        row = end - index
        if end == count_words or row == 1:
            line = " ".join(words[index:end])
            line += " " * (width - len(line))
        else:
            letters = sum(len(words[k]) for k in range(index, end))
            spaces = width - letters
            gaps = row - 1
            base, extra = divmod(spaces, gaps)
            parts = []
            for k in range(index, end - 1):
                pad = base + (1 if k - index < extra else 0)
                parts.append(words[k])
                parts.append(" " * pad)
            parts.append(words[end - 1])
            line = "".join(parts)
        lines.append(line)
        index = end
    return lines
```

## Follow-ups

What does `text_justify(["hello"], 10)` return, and how long is that line?

A middle line has one word. Where do the spare spaces go?
