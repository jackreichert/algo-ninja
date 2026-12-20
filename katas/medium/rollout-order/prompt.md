# Rollout order

Find the lexicographically smallest order in which a release can ship all its features while respecting every dependency.

## Contract

```python
def rollout_order(features: list[str], deps: list[tuple[str, str]]) -> list[str] | None:
```

```javascript
export function rolloutOrder(features, deps) {}
```

Return a list containing each feature exactly once, including features with no dependencies. A pair `(before, after)` in `deps` requires `before` to appear earlier than `after`. Repeated pairs count as one rule.

Compare valid orders at the first position where their names differ. The smaller name wins. Compare names case-sensitively by Unicode code point, with a shorter name first if it is a prefix of the other.

Return `None` if any of the following applies.

- A name occurs more than once in `features`.
- A dependency includes a name missing from `features`.
- A feature depends on itself.
- The dependencies contain a cycle.

If both input lists are empty, return `[]`.

In JavaScript, use `null` for `None`.

## Examples

```python
rollout_order(["web", "api", "db"], [("db", "api"), ("db", "web")]) == ["db", "api", "web"]
rollout_order(["b", "a"], []) == ["a", "b"]
rollout_order(["a", "b"], [("a", "b"), ("b", "a")]) is None
rollout_order(["a"], [("a", "a")]) is None
rollout_order([], []) == []
```

In the first example, both `["db", "api", "web"]` and `["db", "web", "api"]` satisfy the dependencies. The first order wins because `"api"` comes before `"web"`.

## Constraints

- `0 <= len(features) <= 10_000`
- `0 <= len(deps) <= 50_000`
- Aim for O((n + e) log n) time. Here `n` counts features and `e` counts dependency pairs.

## In the interview

If a release is impossible, how could you report which features belong to a cycle and which are simply blocked by it?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 56
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
