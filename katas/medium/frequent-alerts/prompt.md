# Frequent alerts

Return up to `k` distinct alert names, starting with the most frequent.

## Contract

```python
def frequent_alerts(alerts: list[str], k: int) -> list[str]:
```

```javascript
export function frequentAlerts(alerts, k) {}
```

Rank names by decreasing count. Break ties by comparing Unicode code points from left to right, with the smaller code point first. A prefix comes before the longer name. Names are case-sensitive.

Use the same tie rule at the cutoff. If fewer than `k` names occur, return all distinct names in rank order. Return `[]` for an empty log or zero slots. Raise `ValueError` for negative `k`, even on an empty log.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
frequent_alerts(["a", "b", "a", "c", "b", "a"], 2) == ["a", "b"]
frequent_alerts(["b", "a"], 2) == ["a", "b"]
frequent_alerts(["a", "a", "b", "b", "c"], 1) == ["a"]
frequent_alerts(["a"], 0) == []
frequent_alerts([], 3) == []
```

In the third example, both `a` and `b` appear twice. With only one slot, `a` wins the tie.

## Constraints

- `0 <= len(alerts) <= 100_000`
- `k` fits in a normal integer.
- A full sort of the distinct names is acceptable.

## In the interview

Would you choose the same approach for the top ten names and for nearly every distinct name? Compare the time and memory costs.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 63
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
