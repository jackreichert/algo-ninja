def caught_rain(heights: list[int]) -> int:
    if any(height < 0 for height in heights):
        raise ValueError("negative height")
    left = 0
    right = len(heights) - 1
    left_max = 0
    right_max = 0
    water = 0
    while left < right:
        # The smaller bounding wall is the one that decides the water on this side.
        if heights[left] <= heights[right]:
            left_max = max(left_max, heights[left])
            water += left_max - heights[left]
            left += 1
        else:
            right_max = max(right_max, heights[right])
            water += right_max - heights[right]
            right -= 1
    return water
