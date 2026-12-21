from functools import cmp_to_key


def largest_number(values: list[int]) -> str:
    # a belongs first when the concatenation a+b reads larger than b+a.
    parts = [str(value) for value in values]

    def order(left: str, right: str) -> int:
        if left + right > right + left:
            return -1
        if left + right < right + left:
            return 1
        return 0

    parts.sort(key=cmp_to_key(order))
    if not parts or parts[0] == "0":
        return "0"
    return "".join(parts)
