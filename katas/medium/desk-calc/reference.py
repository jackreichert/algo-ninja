def desk_calc(expr: str) -> int:
    stack: list[int] = []
    number = 0
    op = "+"
    last = len(expr) - 1
    for index, mark in enumerate(expr):
        if mark.isdigit():
            number = number * 10 + int(mark)
        if mark in "+-*/" or index == last:
            if op == "+":
                stack.append(number)
            elif op == "-":
                stack.append(-number)
            elif op == "*":
                stack.append(stack.pop() * number)
            else:
                stack.append(int(stack.pop() / number))
            op = mark
            number = 0
    return sum(stack)
