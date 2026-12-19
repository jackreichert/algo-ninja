def widest_hold(heights: list[int]) -> int:
    if any(height < 0 for height in heights):
        raise ValueError("negative height")
    left = 0
    right = len(heights) - 1
    best = 0
    while left < right:
        width = right - left
        # The shorter end limits the hold. Move that end. The taller end can still pair with a later wall.
        if heights[left] <= heights[right]:
            best = max(best, heights[left] * width)
            left += 1
        else:
            best = max(best, heights[right] * width)
            right -= 1
    return best
