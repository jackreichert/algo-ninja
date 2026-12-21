# Walkthrough: Ticket loop

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the lexicographically smallest route that uses every ticket once, starting at `JFK`.

### Gotchas

- Writing the airport before its side trips, in forward order, can commit to a smallest departure that strands unused tickets.
- Sorting the tickets once up front, and not the destinations from each airport, does not decide which flight to take next.

## 2. The solutions

### Slow version

Permute the tickets, keep the sequences that chain from `JFK`, and choose the smallest sequence. That is factorial in the number of tickets.

### Insight

Sort the destinations from each airport. Recurse by popping the smallest one. After the recursive call returns, append the airport. Reverse at the end. The first edges tried are the small ones, and a dead end is recorded last, which reversal turns into the proper tail.

### Walk the second sample

- From `JFK`, `ATL` is smaller than `SFO`, so it is flown first.
- The walk returns `JFK ATL JFK SFO ATL SFO`.
- The other Euler route begins `JFK SFO` and loses the dictionary comparison at the second airport.

### Cost

Sorting the destinations dominates when one airport is busy. The walk itself looks at each ticket once.

## 3. The code

```python
def ticket_loop(tickets: list[list[str]]) -> list[str]:
    graph: dict[str, list[str]] = {}
    for src, dst in tickets:
        graph.setdefault(src, []).append(dst)
    for dests in graph.values():
        dests.sort()
    route: list[str] = []

    def fly(airport: str) -> None:
        dests = graph.get(airport, [])
        while dests:
            fly(dests.pop(0))
        route.append(airport)

    fly("JFK")
    route.reverse()
    return route
```

## Follow-ups

What would you return if no route used every ticket?

How does the same walk change if the route may start at any airport, and you still want the smallest sequence?
