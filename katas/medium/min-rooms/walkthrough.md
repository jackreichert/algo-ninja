# Walkthrough: Minimum rooms

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The maximum number of meetings open at the same time. Ranges are half-open, so an end time frees the room for a start at that same time.

### Gotchas

- Using `<` instead of `<=` when freeing a room. Back-to-back meetings then take two rooms.
- Merging the ranges first. Merged coverage tells you whether anyone is in a room. It does not tell you how many rooms overlap.
- Forgetting to sort.
- Treating this as kata 19. Those blocks are inclusive and the question is "what is the union?" This question is "what is the peak overlap?"

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Compare every pair and build overlap groups. Overlap is not transitive in the way people hope: A overlaps B, and B overlaps C, while A may miss C. Counting "groups" that way over-counts rooms. Sweep in time order instead.

### Insight

Sort the meetings by start time.

Keep a min-heap of end times for rooms that are still busy. The earliest end is on top.

When the next meeting starts, free every room whose meeting has already ended. Because the range is half-open, free a room when `end <= start`.

Then this meeting takes a room. Push its end. The number of ends still in the heap is the number of rooms in use. Track the maximum.

A zero-length meeting pushes `end == start`. The next meeting at that same start will pop it before taking a room. During its own step the heap does hold it, so a lone zero-length meeting reports 1 room. It does not stack on top of another meeting that starts when it ends.

### Walk `[(0, 30), (5, 10), (15, 20)]`

- `(0, 30)` starts. Heap: `[30]`. Rooms: 1.
- `(5, 10)` starts. 30 is still open. Heap: `[10, 30]`. Rooms: 2.
- `(15, 20)` starts. Pop 10 because `10 <= 15`. 30 stays. Heap: `[20, 30]`. Rooms: 2.

Result: 2.

`[(1, 2), (2, 3)]` pops 2 before the second meeting starts, because `2 <= 2`. One room.

### Cost

- Time: O(n log n) for the sort. Each meeting is pushed and popped at most once, so the heap work is also O(n log n).
- Memory: O(n) for the heap.

## 3. The code

Write this version on the sheet.

### Best solution

```python
import heapq


def min_rooms(meetings: list[tuple[int, int]]) -> int:
    for start, end in meetings:
        if end < start:
            raise ValueError("end before start")
    if not meetings:
        return 0
    ordered = sorted(meetings)
    open_ends: list[int] = []
    rooms = 0
    for start, end in ordered:
        # A meeting that ends when the next one starts has already freed the room.
        while open_ends and open_ends[0] <= start:
            heapq.heappop(open_ends)
        heapq.heappush(open_ends, end)
        rooms = max(rooms, len(open_ends))
    return rooms
```

This is the same code as `reference.py`.

Another correct sweep sorts two event lists, starts and ends, and walks a counter. You still have to define what happens when a start and an end share a time. For half-open ranges, process the end first. The heap version makes that choice local: pop ended meetings before you push the new one.

## Follow-ups

- Return the meetings assigned to each room. Store room ids in the heap next to the end times, and reuse a freed id.
- How many rooms are needed if each meeting also needs a setup gap of `g` after it ends? Free the room at `end + g` instead of `end`.
- Inclusive ranges. Free only when `end < start`. Say the bound out loud before you change the comparison.

## Close the interview

"I sort by start. I keep a min-heap of end times that are still occupying a room. Before each meeting I release every room whose end is at or before this start, because the ranges are half-open. The biggest the heap gets is the number of rooms."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
