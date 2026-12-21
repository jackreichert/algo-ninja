# Walkthrough: Fleet time

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: how many arrival groups remain after faster rear cars are forced to match a slower car ahead.

### Gotchas

- Counting cars instead of fleets ignores the catch-up. The sample has five cars and three fleets.
- A car that arrives at exactly the same time as the fleet ahead joins it. Treating equality as a new fleet overcounts.

## 2. The solutions

### Slow version

Simulate positions hour by hour until every car has arrived, and count distinct arrival groups. The times already decide the groups.

### Insight

Sort from the target backward. The fleet ahead has a fixed arrival time. A following car with a smaller or equal time catches it and does not create a fleet. A following car with a greater time becomes the new lead time.

### Walk the sample

- Car at 10, time 1. First fleet.
- Car at 8, time 1. Joins.
- Car at 5, time 7. Second fleet.
- Car at 3, time 3. Joins the time-7 fleet.
- Car at 0, time 12. Third fleet.

### Cost

Sorting the cars dominates. The scan after that is linear.

## 3. The code

```python
def fleet_time(target: int, position: list[int], speed: list[int]) -> int:
    order = sorted(range(len(position)), key=lambda index: -position[index])
    fleets = 0
    lead_num = 0
    lead_den = 1
    for index in order:
        gap = target - position[index]
        pace = speed[index]
        # A car joins the fleet ahead when its arrival time is not strictly later.
        if fleets and gap * lead_den <= lead_num * pace:
            continue
        fleets += 1
        lead_num = gap
        lead_den = pace
    return fleets
```

## Follow-ups

What changes if a faster car is allowed to pass?

How would you return the arrival time of each fleet, not only the count?
