def range_sums(values: list[int], ops: list) -> list[int]:
    # set sends the delta new - old. A sum is two prefixes.
    length = len(values)
    tree = [0] * (length + 1)
    current = list(values)

    def add(index, delta):
        index += 1
        while index <= length:
            tree[index] += delta
            index += index & -index

    def prefix(index):
        total = 0
        while index:
            total += tree[index]
            index -= index & -index
        return total

    for index, value in enumerate(current):
        add(index, value)
    out = []
    for op, left, right in ops:
        if op == "sum":
            out.append(prefix(right + 1) - prefix(left))
        else:
            add(left, right - current[left])
            current[left] = right
    return out
