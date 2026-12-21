def reverse_pairs(values: list[int]) -> int:
    # Count across sorted halves, then merge them.
    arr = list(values)

    def merge(lo, mid, hi):
        merged = []
        i, j = lo, mid
        while i < mid and j < hi:
            if arr[i] <= arr[j]:
                merged.append(arr[i])
                i += 1
            else:
                merged.append(arr[j])
                j += 1
        merged.extend(arr[i:mid])
        merged.extend(arr[j:hi])
        arr[lo:hi] = merged

    def sort(lo, hi):
        if hi - lo <= 1:
            return 0
        mid = (lo + hi) // 2
        count = sort(lo, mid) + sort(mid, hi)
        right = mid
        for left in range(lo, mid):
            while right < hi and arr[left] > 2 * arr[right]:
                right += 1
            count += right - mid
        merge(lo, mid, hi)
        return count

    return sort(0, len(arr))
