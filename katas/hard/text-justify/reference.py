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
