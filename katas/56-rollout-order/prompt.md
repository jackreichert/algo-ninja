# Rollout order

A release has named features and dependency pairs. A pair `(before, after)` means `before` must ship before `after`.

Return one valid shipping order of every feature.

## Contract

```python
def rollout_order(features: list[str], deps: list[tuple[str, str]]) -> list[str] | None:
```

```javascript
export function rolloutOrder(features, deps) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

If several orders are valid, return the lexicographically smallest one. Compare names as strings.

Return `None` when:

- a dependency names a feature that is not in `features`
- a feature depends on itself
- the dependencies contain a cycle
- `features` contains a duplicate name

A repeated dependency pair is the same rule once. It is not a cycle.

Features with no dependencies still appear in the order.

An empty feature list returns an empty list.

Compare names case-sensitively by Unicode code point. If one name is a prefix of the other, the shorter name comes first.

## Examples

```python
rollout_order(["web", "api", "db"], [("db", "api"), ("db", "web")]) == ["db", "api", "web"]
rollout_order(["b", "a"], []) == ["a", "b"]
rollout_order(["a", "b"], [("a", "b"), ("b", "a")]) is None
rollout_order(["a"], [("a", "a")]) is None
rollout_order([], []) == []
```

## Constraints

- `0 <= len(features) <= 10_000`
- `0 <= len(deps) <= 50_000`
- Aim for O((n + e) log n) time. The log factor comes from always releasing the smallest ready name.

## In the interview

Features `b` and `z` are ready. Shipping `b` makes `a` ready. Trace what happens if you finish the original batch first. How would you report an actual cycle separately from features waiting on it?

```bash
uv run dojo test 56
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
