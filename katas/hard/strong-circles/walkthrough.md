# Walkthrough: Strong circles

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The sets of towns that can all reach one another along one-way roads. Each town appears once. Circles are sorted.

### Gotchas

- Treating a one-way chain as a circle. Town 1 can reach town 3 in the example, and 3 cannot reach back.
- Returning the circles in the order the walk finished. The tests compare a sorted list.
- Forgetting a town that has no road. It is a circle of one.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

For every pair of towns, search one way and then the other. That is correct and far too slow once the web is large.

### Insight

One forward walk records a finishing order. The reversed roads, walked from the last finisher, stay inside one circle. The next unvisited town starts the next circle.

### Walk

Roads `0 -> 1 -> 2 -> 0` and `1 -> 3`. The forward walk finishes 2, then 3, then 1, then 0. Walking backward from 0 gathers 0, 1, and 2. Town 3 is left as its own circle. Sorted, that is `[[0, 1, 2], [3]]`.

### Cost

- Time: O(towns + roads).
- Memory: O(towns + roads) for the two webs and the finish order.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def strong_circles(towns: int, roads: list[list[int]]) -> list[list[int]]:
    if type(towns) is not int or towns < 1:
        raise ValueError("towns must be at least 1")
    forward: list[list[int]] = [[] for _ in range(towns)]
    backward: list[list[int]] = [[] for _ in range(towns)]
    for road in roads:
        if not isinstance(road, (list, tuple)) or len(road) != 2:
            raise ValueError("a road needs two towns")
        src, dst = road
        if any(type(value) is not int for value in road):
            raise ValueError("road entries must be integers")
        if not (0 <= src < towns and 0 <= dst < towns):
            raise ValueError("town out of range")
        forward[src].append(dst)
        backward[dst].append(src)
    order: list[int] = []
    seen = [False] * towns

    def finish(town: int) -> None:
        seen[town] = True
        for nxt in forward[town]:
            if not seen[nxt]:
                finish(nxt)
        order.append(town)

    for town in range(towns):
        if not seen[town]:
            finish(town)
    seen = [False] * towns
    circles: list[list[int]] = []

    def collect(town: int, circle: list[int]) -> None:
        seen[town] = True
        circle.append(town)
        for nxt in backward[town]:
            if not seen[nxt]:
                collect(nxt, circle)

    for town in reversed(order):
        if seen[town]:
            continue
        circle: list[int] = []
        collect(town, circle)
        circle.sort()
        circles.append(circle)
    # Finish order is an artifact of the walk. Sort the circles by their smallest town.
    circles.sort(key=lambda circle: circle[0])
    return circles
```

This is the same code as `reference.py`.

## Follow-ups

- Also return one town in each circle that every town of the circle can reach inside the circle. Any town works. Say why.
- The roads are undirected. Then a circle is an ordinary connected component, and one walk is enough.

## Close the interview

"I finish a forward walk, then walk the reversed roads from the last finisher. Each of those walks is one circle. I sort them before returning."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
