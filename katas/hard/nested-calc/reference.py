def nested_calc(expr: str) -> int:
    def parse(index: int) -> tuple[int, int]:
        total = 0
        sign = 1
        number = 0
        while index < len(expr):
            mark = expr[index]
            if mark.isdigit():
                number = number * 10 + int(mark)
                index += 1
                continue
            if mark == "+":
                total += sign * number
                number = 0
                sign = 1
                index += 1
                continue
            if mark == "-":
                total += sign * number
                number = 0
                sign = -1
                index += 1
                continue
            if mark == "(":
                number, index = parse(index + 1)
                continue
            if mark == ")":
                total += sign * number
                return total, index + 1
            index += 1
        total += sign * number
        return total, index

    return parse(0)[0]
