# Walkthrough: Nested calc

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the value of a `+` and `-` expression with parentheses and unary minus.

### Gotchas

- Applying the minus only to the first number inside the parentheses turns `1-(2-3)` into `1-2-3`. The minus applies to the whole group.
- Flushing the total at a `)` and forgetting the sign that preceded the `(` drops the flip.

## 2. The solutions

### Slow version

Convert the parentheses to an explicit stack of characters and evaluate with a second pass. The recursive read does both jobs at once.

### Insight

Scan with a total, a sign, and the number currently being read. `+` or `-` commits `sign * number` and sets the next sign. `(` recursively reads a group and stores that value as the current number, so the sign outside applies when the next operator commits it. `)` commits and returns.

### Walk `1-(2-3)`

- Commit 1, and set the sign to minus, when `(` begins.
- The inner call commits 2, subtracts 3, and returns `-1` at `)`.
- The outer number is now `-1`. End of input commits `-( -1 )`. The total is 2.

### Cost

One pass over the characters. The call depth is the nesting depth.

## 3. The code

```python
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
```

## Follow-ups

How would you add `*` and `/` back without giving up the parentheses?

What changes if a minus may appear in front of another minus, as in `--2`?
