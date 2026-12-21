# Ticket loop

`tickets` are directed flights `[src, dst]`. Use every ticket once. Start at `JFK`. When several tickets leave the airport you are standing in, the route that should win is the one that comes first in dictionary order. Return that route as the list of airports, including the start.

A valid route exists. The result is not a route that merely uses the smallest departure first and then gets stuck with tickets left over. Leave each ticket list unchanged.

## Contract

```python
def ticket_loop(tickets: list[list[str]]) -> list[str]:
```

```javascript
export function ticketLoop(tickets) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
ticket_loop([["MUC", "LHR"], ["JFK", "MUC"], ["SFO", "SJC"], ["LHR", "SFO"]]) == ["JFK", "MUC", "LHR", "SFO", "SJC"]
ticket_loop([["JFK", "SFO"], ["JFK", "ATL"], ["SFO", "ATL"], ["ATL", "JFK"], ["ATL", "SFO"]]) == ["JFK", "ATL", "JFK", "SFO", "ATL", "SFO"]
```

From `JFK` the second pile offers `ATL` and `SFO`. Both `JFK, ATL, JFK, SFO, ATL, SFO` and `JFK, SFO, ATL, JFK, ATL, SFO` use every ticket. `ATL` comes before `SFO`, so the first route is the one the contract wants.

## Constraints

- Airport codes are uppercase strings. A valid route that uses every ticket exists.
- The route starts at `JFK` and is the lexicographically smallest valid route.
- Do not reorder the caller's ticket lists.

## In the interview

Taking the alphabetically first unused ticket can dead-end before the tickets are gone. Where do you record an airport so the dead-end becomes the end of the route instead of a failure?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 163
```
