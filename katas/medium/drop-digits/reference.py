def drop_digits(digits: str, k: int) -> str:
    kept: list[str] = []
    for mark in digits:
        while k and kept and kept[-1] > mark:
            kept.pop()
            k -= 1
        kept.append(mark)
    if k:
        kept = kept[:-k]
    trimmed = "".join(kept).lstrip("0")
    return trimmed if trimmed else "0"
