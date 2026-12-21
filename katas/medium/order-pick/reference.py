def order_pick(values: list[int], k: int) -> int:
    nums = list(values)
    target = k - 1

    def select(lo: int, hi: int) -> int:
        if lo == hi:
            return nums[lo]
        pivot = nums[(lo + hi) // 2]
        lt = lo
        index = lo
        gt = hi
        while index <= gt:
            if nums[index] < pivot:
                nums[lt], nums[index] = nums[index], nums[lt]
                lt += 1
                index += 1
            elif nums[index] > pivot:
                nums[gt], nums[index] = nums[index], nums[gt]
                gt -= 1
            else:
                index += 1
        if target < lt:
            return select(lo, lt - 1)
        if target > gt:
            return select(gt + 1, hi)
        return nums[target]

    return select(0, len(nums) - 1)
