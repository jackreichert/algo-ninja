def three_sum(values: list[int]) -> list[list[int]]:
    ordered = sorted(values)
    found: list[list[int]] = []
    for index, value in enumerate(ordered):
        if index and value == ordered[index - 1]:
            continue
        lo, hi = index + 1, len(ordered) - 1
        while lo < hi:
            total = value + ordered[lo] + ordered[hi]
            if total == 0:
                found.append([value, ordered[lo], ordered[hi]])
                lo += 1
                hi -= 1
                while lo < hi and ordered[lo] == ordered[lo - 1]:
                    lo += 1
                while lo < hi and ordered[hi] == ordered[hi + 1]:
                    hi -= 1
            elif total < 0:
                lo += 1
            else:
                hi -= 1
    return found
