def missing_positive(values: list[int]) -> int:
    # Seat k belongs at index k - 1. The first empty seat is the answer.
    nums = list(values)
    length = len(nums)
    for index in range(length):
        while 1 <= nums[index] <= length and nums[nums[index] - 1] != nums[index]:
            seat = nums[index] - 1
            nums[index], nums[seat] = nums[seat], nums[index]
    for index, value in enumerate(nums):
        if value != index + 1:
            return index + 1
    return length + 1
