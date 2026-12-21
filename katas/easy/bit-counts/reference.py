def bit_counts(n: int) -> list[int]:
    # Dropping the last bit leaves a count that is already stored.
    ans = [0] * (n + 1)
    for i in range(1, n + 1):
        ans[i] = ans[i >> 1] + (i & 1)
    return ans
