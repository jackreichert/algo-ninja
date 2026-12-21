def next_order(values: list[int]) -> list[int]:
    # The pivot is the last ascent. The suffix after it is reversed.
    nums = list(values)
    index = len(nums) - 2
    while index >= 0 and nums[index] >= nums[index + 1]:
        index -= 1
    if index >= 0:
        later = len(nums) - 1
        while nums[later] <= nums[index]:
            later -= 1
        nums[index], nums[later] = nums[later], nums[index]
    left, right = index + 1, len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1
    return nums
