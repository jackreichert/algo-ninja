# Walkthrough: Heap sort

Open this when you have a solution, or when you want the lesson.

![Heap sort](sort.gif)

Each bar is one value. The arrow is a sift, and sorted values collect on the right. [RolandH, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sorting_heapsort_anim.gif), CC BY-SA 3.0.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Turn the list into a max-heap. Then move the root, which is the largest value, to the end, and repair the heap on the prefix that remains.

### Gotchas

- Sifting up during the build. Building from the last parent and sifting down is the linear build.
- Using `2i` and `2i + 1` as the children. Those are the 1-indexed formulas. Here the root is index 0.
- Including the sorted suffix in the sift. The size argument shrinks.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Selection sort, with a heap so each next maximum costs a logarithmic repair instead of a linear scan.

### Insight

Sift a node down while a child is larger. After the heap exists, swap the root into the sorted suffix and sift the new root on the unsorted prefix.

### Walk `[3, 1, 2]`

The only parent is index 0. Its children are 1 and 2. The root 3 is already the largest, so the heap stands.

Swap the root with the last cell. The list is `[2, 1, 3]`. Sift the prefix of length 2. 2 is greater than 1, so it stays. Swap the new root into index 1. The list is `[1, 2, 3]`.

### Cost

- Time: O(n log n) on every input. Building the heap is O(n). Each of the n extracts is O(log n).
- Memory: O(n) for the copy. The heap is in place on that copy, plus O(1) indexes.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def heap_sort(values: list[int]) -> list[int]:
    ordered = list(values)
    last = len(ordered)
    for index in range(last // 2 - 1, -1, -1):
        _sift(ordered, last, index)
    for end in range(last - 1, 0, -1):
        ordered[0], ordered[end] = ordered[end], ordered[0]
        _sift(ordered, end, 0)
    return ordered


def _sift(ordered: list[int], size: int, root: int) -> None:
    while True:
        largest = root
        left = 2 * root + 1
        right = left + 1
        if left < size and ordered[left] > ordered[largest]:
            largest = left
        if right < size and ordered[right] > ordered[largest]:
            largest = right
        if largest == root:
            return
        ordered[root], ordered[largest] = ordered[largest], ordered[root]
        root = largest
```

This is the same code as `reference.py`.

## Follow-ups

- A binary heap as its own structure, with push and pop. Kata 62 keeps a heap of size k.
- Replace the comparison and this becomes a min-heap that extracts the smallest value first.
- Introsort uses this as the fallback when quick sort's recursion gets deep.

## Close the interview

"I build a max-heap in the array, parent before children from the bottom. I then swap the root to the end and sift the prefix down. Children of i are 2i + 1 and 2i + 2."

`interview.md` is this solution as speech. Say it while you write the sheet.

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
