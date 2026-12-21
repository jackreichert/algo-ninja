# Walkthrough: Rock crash

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the survivors of one-dimensional crashes, in order. Same direction does not collide.

### Gotchas

- Crashing every positive with every later negative ignores rocks between them. `-5` in `[5, 10, -5]` never passes `10`.
- Letting the larger rock survive on a tie leaves a rock the contract destroys. Equal magnitudes both vanish.

## 2. The solutions

### Slow version

Simulate positions until every collision has been applied. The stack reaches the same survivors without coordinates.

### Insight

Scan left to right. Right-movers and unopposed left-movers sit on a stack. A left-mover pops smaller right-movers. If the top is equal, both die. If the top is larger, the newcomer dies. Otherwise the newcomer is now unopposed and is pushed.

### Walk `[10, 2, -5]`

- Push `10`, push `2`.
- `-5` is larger than `2`, so `2` pops.
- `-5` is smaller than `10`, so `-5` dies.
- The stack is `[10]`.

### Cost

Each rock is pushed once and popped at most once. Linear in the row.

## 3. The code

```python
def rock_crash(rocks: list[int]) -> list[int]:
    survived: list[int] = []
    for rock in rocks:
        alive = True
        while alive and rock < 0 and survived and survived[-1] > 0:
            if survived[-1] < -rock:
                survived.pop()
                continue
            if survived[-1] == -rock:
                survived.pop()
            alive = False
        if alive:
            survived.append(rock)
    return survived
```

## Follow-ups

What would you return if a crash produced a new rock whose size was the difference, instead of keeping the larger one?

How does the stack change if rocks can also stand still, with a value of 0?
