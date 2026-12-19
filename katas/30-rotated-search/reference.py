def rotated_search(versions: list[int], target: int) -> int:
    lo = 0
    hi = len(versions) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if versions[mid] == target:
            return mid
        # A one-index half is sorted, and the target test keeps lo inclusive.
        if versions[lo] <= versions[mid]:
            if versions[lo] <= target < versions[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        elif versions[mid] < target <= versions[hi]:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
