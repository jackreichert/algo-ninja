def expression_ways(expr: str) -> list[int]:
    # Every operator is a split. Repeated results collapse at the end.
    memo: dict[str, list[int]] = {}

    def ways(text: str) -> list[int]:
        if text in memo:
            return memo[text]
        found = []
        for index, mark in enumerate(text):
            if mark not in "+-*":
                continue
            for left in ways(text[:index]):
                for right in ways(text[index + 1 :]):
                    if mark == "+":
                        found.append(left + right)
                    elif mark == "-":
                        found.append(left - right)
                    else:
                        found.append(left * right)
        if not found:
            found = [int(text)]
        memo[text] = found
        return found

    return sorted(set(ways(expr)))
