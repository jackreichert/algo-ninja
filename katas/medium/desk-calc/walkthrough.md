# Walkthrough: Desk calc

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the value of a flat expression, with multiply and divide before add and subtract, and division toward zero.

### Gotchas

- Applying every operator left to right turns `3+2*2` into 10. Multiplication has to combine before the pending addition.
- Floor division sends negative quotients away from zero. `int` truncation, not `//`, is the rule once a term is negative.

## 2. The solutions

### Slow version

Split into numbers and operators, then scan twice: once to collapse `*` and `/`, and once to add. That works and uses more passes than the stack.

### Insight

Keep the previous operator. On each completed number, if that operator is `+` or `-`, push the signed number. If it is `*` or `/`, replace the top of the stack with the product or the truncated quotient. Sum at the end.

### Walk `3+2*2`

- See `+` after 3. Push 3. The pending operator becomes `+`.
- See `*` after 2. Push 2. The pending operator becomes `*`.
- End on 2. Pop 2, push `2 * 2`.
- The stack is `3` and `4`. The sum is 7.

### Cost

One pass over the characters, and a stack proportional to the number of additive terms.

## 3. The code

```python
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
```

## Follow-ups

Nested calc adds parentheses and removes multiply. Which part of this stack survives?

What would you change to report a fraction instead of truncating?
