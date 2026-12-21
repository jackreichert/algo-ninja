def one_edit(left: str, right: str) -> bool:
    # One mismatch spends the only edit. A second mismatch is too many.
    if abs(len(left) - len(right)) > 1:
        return False
    if len(left) > len(right):
        left, right = right, left
    short_index = 0
    long_index = 0
    used = False
    while short_index < len(left) and long_index < len(right):
        if left[short_index] == right[long_index]:
            short_index += 1
            long_index += 1
            continue
        if used:
            return False
        used = True
        if len(left) == len(right):
            short_index += 1
        long_index += 1
    return True
