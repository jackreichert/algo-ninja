# Walkthrough: Minimum heap

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

A minimum heap as a class. Push any integer. Peek and pop always see the smallest one. You write the sift. `heapq` is the library version of this class.

### Gotchas

- Calling `heapq`. The tests reject it. The point is the index arithmetic.
- Sifting down toward the larger child. The parent has to become the smaller of the three.
- Forgetting to move the last value into the hole before sifting. The root would be duplicated or lost.
- Swapping while the parent is equal to the child. Equal values are already in heap order. Stop.
- Popping the last value and also treating it as a hole to fill. A one-element heap returns that value and becomes empty.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Keep a list and scan it on every pop. That pop is O(n). A sorted list, with the new value inserted in order, makes pop O(1) and push O(n).

### Insight

A complete binary tree lets you store the heap in a list with no node objects. Index 0 is the root. Children of `i` are `2i + 1` and `2i + 2`. Parent of `i` is `(i - 1) // 2`.

The heap property: every parent is less than or equal to its children. The smallest value is therefore at index 0.

Push appends, which keeps the tree complete, then sifts up. Pop saves the root, moves the last value into the hole, then sifts down. Sift down swaps with the smaller child, so the heap property comes back.

### Walk push 5, push 1, push 4, then pop

- Push 5. The list is `[5]`.
- Push 1. The list is `[5, 1]`. 1 is smaller than its parent, so it swaps. The list is `[1, 5]`.
- Push 4. The list is `[1, 5, 4]`. 4 is smaller than 5, so it swaps. The list is `[1, 4, 5]`. 4 is larger than the root, so it stops.
- Peek reads index 0, which is 1.
- Pop saves 1, moves 5 into the hole, and sifts down. 5 swaps with 4. Pop returns 1. The list is `[4, 5]`.
- Pop returns 4, then 5.

A second 1 sits beside the first. Either 1 may come out first. Both come out before any larger value.

### Cost

- Time: O(log n) for `push` and `pop`. The sift walks at most the height of the tree. O(1) for `peek` and `size`.
- Memory: O(n) for the list.

## 3. The code

Write this version on the sheet.

### Best solution

```python
class MinHeap:
    def __init__(self) -> None:
        self._items: list[int] = []

    def push(self, value: int) -> None:
        self._items.append(value)
        self._sift_up(len(self._items) - 1)

    def pop(self) -> int:
        if not self._items:
            raise ValueError("empty")
        last = self._items.pop()
        if not self._items:
            return last
        root = self._items[0]
        self._items[0] = last
        self._sift_down(0)
        return root

    def peek(self) -> int:
        if not self._items:
            raise ValueError("empty")
        return self._items[0]

    def size(self) -> int:
        return len(self._items)

    def _sift_up(self, index: int) -> None:
        items = self._items
        while index > 0:
            parent = (index - 1) // 2
            if items[parent] <= items[index]:
                return
            items[parent], items[index] = items[index], items[parent]
            index = parent

    def _sift_down(self, index: int) -> None:
        items = self._items
        size = len(items)
        while True:
            left = index * 2 + 1
            right = left + 1
            smallest = index
            if left < size and items[left] < items[smallest]:
                smallest = left
            if right < size and items[right] < items[smallest]:
                smallest = right
            if smallest == index:
                return
            items[index], items[smallest] = items[smallest], items[index]
            index = smallest
```

This is the same code as `reference.py`.

## Follow-ups

- Turn this into a maximum heap. Which comparison flips?
- A heap of size `k` that keeps the largest `k` values from a stream. Which end do you evict?
- Heap sort builds this structure and then pops. Where does kata 61 do that work?
- `push` and `pop` are O(log n). Say what the height of a complete tree has to do with that bound.

## Close the interview

"The heap lives in a list. Index 0 is the minimum. Push appends and sifts up. Pop saves the root, moves the last value into the hole, and sifts down toward the smaller child."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
