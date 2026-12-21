def four_sum(values: list[int], target: int) -> list[list[int]]:
    nums = sorted(values)
    found: list[list[int]] = []
    size = len(nums)
    for i in range(size):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        for j in range(i + 1, size):
            if j > i + 1 and nums[j] == nums[j - 1]:
                continue
            left = j + 1
            right = size - 1
            need = target - nums[i] - nums[j]
            while left < right:
                total = nums[left] + nums[right]
                if total == need:
                    found.append([nums[i], nums[j], nums[left], nums[right]])
                    left += 1
                    right -= 1
                    while left < right and nums[left] == nums[left - 1]:
                        left += 1
                    while left < right and nums[right] == nums[right + 1]:
                        right -= 1
                elif total < need:
                    left += 1
                else:
                    right -= 1
    return found
