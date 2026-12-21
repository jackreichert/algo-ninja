def balloon_burst(nums: list[int]) -> int:
    # Sentinels of 1 stand outside the row. The last balloon burst in a span scores the product.
    scores = [1, *nums, 1]
    width = len(scores)
    best = [[0] * width for _ in range(width)]
    for span in range(2, width):
        for left in range(width - span):
            right = left + span
            for burst in range(left + 1, right):
                total = (
                    scores[left] * scores[burst] * scores[right]
                    + best[left][burst]
                    + best[burst][right]
                )
                if total > best[left][right]:
                    best[left][right] = total
    return best[0][width - 1]
