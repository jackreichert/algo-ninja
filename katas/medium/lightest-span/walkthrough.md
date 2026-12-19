# Walkthrough: Lightest span

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The minimum total weight of a set of undirected roads that connects every town and has no cycle. Disconnected towns return None. One town returns 0.

### Gotchas

- Taking every light road, including one whose ends are already connected. That road is a cycle.
- Returning 0 when two towns have no road. They are not connected.
- Sorting only by weight and then depending on the input order for the story. The total does not change. The set of roads can.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

List every subset of roads, keep the ones that connect the towns without a cycle, and take the smallest total. That is correct and exponential.

### Insight

The lightest road that does not close a cycle is safe to keep. Union-find answers 'already connected?' while you walk the roads from light to heavy.

### Walk

Roads of weight 1, 2, and 9 on three towns. Weight 1 joins 0 and 1. Weight 2 joins that group to 2. The span weighs 3. Weight 9 links towns that already share a group, so it is skipped.

### Cost

- Time: O(roads log roads) for the sort. Nearly O(1) per union after that.
- Memory: O(towns) for the groups.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def lightest_span(towns: int, roads: list[list[int]]) -> int | None:
    if type(towns) is not int or towns < 1:
        raise ValueError("towns must be at least 1")
    chosen: list[tuple[int, int, int]] = []
    for road in roads:
        if not isinstance(road, (list, tuple)) or len(road) != 3:
            raise ValueError("a road needs two towns and a weight")
        src, dst, weight = road
        if any(type(value) is not int for value in road):
            raise ValueError("road entries must be integers")
        if not (0 <= src < towns and 0 <= dst < towns):
            raise ValueError("town out of range")
        chosen.append((weight, min(src, dst), max(src, dst)))
    if towns == 1:
        return 0
    parent = list(range(towns))
    rank = [0] * towns

    def find(item: int) -> int:
        if parent[item] != item:
            parent[item] = find(parent[item])
        return parent[item]

    def union(left: int, right: int) -> bool:
        left = find(left)
        right = find(right)
        if left == right:
            return False
        if rank[left] < rank[right]:
            left, right = right, left
        parent[right] = left
        if rank[left] == rank[right]:
            rank[left] += 1
        return True

    total = 0
    used = 0
    for weight, src, dst in sorted(chosen):
        # The ends already share a group, so this road would close a cycle.
        if not union(src, dst):
            continue
        total += weight
        used += 1
    if used != towns - 1:
        return None
    return total
```

This is the same code as `reference.py`.

## Follow-ups

- Return the roads, not only the total. Keep the pair you accepted, in the order you accepted them.
- The heaviest road on the span should be as light as possible, even if the total grows. The sort key changes. The union test does not.

## Close the interview

"I sort the roads by weight and keep a road only when its ends are still in different groups. Fewer than towns - 1 roads means the web is split."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
