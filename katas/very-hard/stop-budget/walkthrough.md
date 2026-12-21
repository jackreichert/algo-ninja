# Walkthrough: Stop budget

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the cheapest price with at most `stops` cities between the ends.

### Gotchas

- Relaxing flights in place can ride `0 → 1 → 2 → 3` inside the one-stop budget and return 400.
- Zero stops is not "free to stay except at the end." A different end still needs a direct flight. The same city costs 0.

## 2. The solutions

### Slow version

Search every path, abandon a path that has used too many flights, and keep the cheapest arrival. That is correct and it repeats the same city at the same hop count.

### Insight

`dist[city]` after `r` rounds is the cheapest price using at most `r` flights. Build the next list from the previous list only. Run `stops + 1` rounds. `None` means no route has reached that city yet.

### Walk one stop toward city 3

- Start: city 0 costs 0.
- After one flight: city 1 costs 100.
- After two flights: city 3 costs 700, and city 2 costs 200. City 3 via city 2 is not in this round.

### Cost

`stops` times the number of flights. Prices are nonnegative, so a visited hop count does not need a negative-cycle check.

## 3. The code

```python
def stop_budget(
    cities: int,
    flights: list[list[int]],
    start: int,
    end: int,
    stops: int,
) -> int | None:
    # Each round reads the previous round, so a path cannot grow extra hops.
    dist: list[int | None] = [None] * cities
    dist[start] = 0
    for _ in range(stops + 1):
        nxt = dist[:]
        for src, dst, price in flights:
            if dist[src] is None:
                continue
            cand = dist[src] + price
            if nxt[dst] is None or cand < nxt[dst]:
                nxt[dst] = cand
        dist = nxt
    return dist[end]
```

## Follow-ups

What would you store if the caller wanted the route, not only the price?

A route that costs 0 is reachable. How do you tell that city from one that no flight has reached?
