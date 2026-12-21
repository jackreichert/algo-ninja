def shape_rebuild(preorder: list[int], inorder: list[int]) -> list | None:
    if not preorder or not inorder:
        return None
    index = {value: place for place, value in enumerate(inorder)}

    def build(pre_lo: int, pre_hi: int, in_lo: int, in_hi: int) -> list | None:
        if pre_lo > pre_hi:
            return None
        root = preorder[pre_lo]
        mid = index[root]
        left_count = mid - in_lo
        left = build(pre_lo + 1, pre_lo + left_count, in_lo, mid - 1)
        right = build(pre_lo + left_count + 1, pre_hi, mid + 1, in_hi)
        return [root, left, right]

    return build(0, len(preorder) - 1, 0, len(inorder) - 1)
