# Walkthrough: Extra road

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Add each undirected road in order. The road whose towns are already connected is the extra one. Return it in the given order.

### Gotchas

- Sorting the two endpoints. The answer keeps the order from the input.
- Returning the last road every time. A later road can be a normal link to a new town.
- Stopping at the extra road and skipping the check that the rest still joins into one web.
- A town joined to itself. That road is extra. The find lands on the same root immediately.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Skip one road at a time, starting from the end, and test whether the other roads form a tree. The first success is the extra road. That repeats the connectivity work once per road.

### Insight

Union-find keeps a parent for each town. Path compression and union by rank keep find cheap. A road that finds both towns on the same root is the extra road. One successful union per other road, on this many towns, leaves a single web.

### Walk `[[0, 1], [1, 2], [2, 0], [2, 3]]`

`[0, 1]` joins 0 and 1. `[1, 2]` joins 2 to that group. `[2, 0]` finds both towns already together, so it is the extra road. `[2, 3]` still joins 3, and the web is one piece.

The answer is `[2, 0]`, the same order as the input, not `[0, 2]`.

### Cost

- Time: O(n) with path compression and union by rank, for all practical inputs. The inverse Ackermann factor is treated as constant.
- Memory: O(n) for the parent and rank arrays.

## 3. The code

Write the best version on the sheet. The lesser version is here because an interview still asks to see it.

### Best solution

```python
def extra_road(towns: int, roads: list[list[int]]) -> list[int]:
    if towns < 1:
        raise ValueError("towns must be at least 1")
    if len(roads) != towns:
        raise ValueError("a connected web plus one extra road has one road per town")
    parent = list(range(towns))
    rank = [0] * towns

    def find(item: int) -> int:
        while parent[item] != item:
            parent[item] = parent[parent[item]]
            item = parent[item]
        return item

    def union(left: int, right: int) -> bool:
        root_left = find(left)
        root_right = find(right)
        if root_left == root_right:
            return False
        if rank[root_left] < rank[root_right]:
            parent[root_left] = root_right
        elif rank[root_right] < rank[root_left]:
            parent[root_right] = root_left
        else:
            parent[root_right] = root_left
            rank[root_left] += 1
        return True

    extra: list[int] | None = None
    for road in roads:
        if not isinstance(road, (list, tuple)) or len(road) != 2:
            raise ValueError("a road needs two towns")
        left, right = road
        if any(type(value) is not int for value in road):
            raise ValueError("road entries must be integers")
        if not (0 <= left < towns and 0 <= right < towns):
            raise ValueError("town out of range")
        if not union(left, right):
            if extra is not None:
                raise ValueError("more than one extra road")
            extra = [left, right]
    if extra is None:
        raise ValueError("no extra road")
    roots = sum(1 for item in range(towns) if find(item) == item)
    if roots != 1:
        raise ValueError("towns are not one web")
    return extra
```

This is the same code as `reference.py`.

### A lesser solution

The tests call `extra_road`. This version tries deleting each road until the rest is a tree. On a valid web it finds the same road. It does more work.

```python
def extra_road_slow(towns, roads):
    def is_tree(skip):
        parent = list(range(towns))

        def find(item):
            while parent[item] != item:
                parent[item] = parent[parent[item]]
                item = parent[item]
            return item

        merges = 0
        for index, road in enumerate(roads):
            if index == skip:
                continue
            left, right = road
            root_left = find(left)
            root_right = find(right)
            if root_left == root_right:
                return False
            parent[root_right] = root_left
            merges += 1
        return merges == towns - 1

    for index in range(len(roads) - 1, -1, -1):
        if is_tree(index):
            road = roads[index]
            return [road[0], road[1]]
    raise ValueError("no extra road")
```

## Follow-ups

- The heaviest road on the loop, when each road has a cost. That is a different scan.
- Report, as each road arrives, whether it closed a loop.
- Count how many towns are still outside the main web before the extra road is added.

## Close the interview

"I add each road with union-find. The road whose towns are already connected is the extra one. I return that pair in the order it was given."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
