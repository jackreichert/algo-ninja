# Rollout order

List every feature once, in the lexicographically smallest order that respects every dependency.

## What you are ordering

`features` is the full set of names to ship. A name with no dependency is still in the list. Shipping skips nobody.

A dependency is a pair `(before, after)`. `before` has to appear earlier in the list than `after`. The pair is not the other way around. A repeated pair is the same rule twice. It is not a cycle.

A valid order contains each feature once and obeys every pair. Among those orders, pick the lexicographically smallest.

Compare two orders at the first position where the names differ. The smaller name at that position wins. The rest of the list does not matter. Compare the names by Unicode code point, from left to right, case-sensitive. If one name is a prefix of the other, the shorter name is smaller. `"app"` comes before `"apple"`. `"B"` and `"b"` are different names.

That order is not the order of `features`. It is not "walk `features` from left to right and ship a name when it first looks free." A name that becomes free late still comes first if it is smaller than a larger name that was already free.

Code points are the Unicode numbers of the characters. They are not JavaScript's UTF-16 units. `"Ａ"` is U+FF21. `"😀"` is U+1F600. U+FF21 is smaller, so `"Ａ"` comes before `"😀"`. In JavaScript, `"Ａ" < "😀"` is false, because `<` compares 16-bit units and the emoji starts with a unit smaller than U+FF21. Do not use that comparison.

## Contract

```python
def rollout_order(features: list[str], deps: list[tuple[str, str]]) -> list[str] | None:
```

```javascript
export function rolloutOrder(features, deps) {}
```

Return that order. If both lists are empty, return `[]`.

Return `None` when any of these is true:

- A name occurs more than once in `features`.
- A dependency names something that is not in `features`.
- A feature depends on itself.
- The dependencies contain a cycle.

A cycle makes the whole answer `None`. Do not return the features that sit outside the cycle. One bad name fails the whole call. You do not drop the bad name and order the rest.

In JavaScript, dependencies arrive as arrays of two names. Use `null` for `None`.

## Examples

```python
rollout_order(["web", "api", "db"], [("db", "api"), ("db", "web")]) == ["db", "api", "web"]
rollout_order(["b", "a"], []) == ["a", "b"]
rollout_order(["a", "b"], [("a", "b"), ("a", "b")]) == ["a", "b"]
rollout_order([], []) == []
```

`db` has to come before both `api` and `web`. Both `["db", "api", "web"]` and `["db", "web", "api"]` are valid. They match at `db`, then `"api"` comes before `"web"`. The first list wins.

With no dependencies, `["b", "a"]` still ships as `["a", "b"]`. The input listed `b` first. That is not the shipping order.

The pair `("a", "b")` listed twice is one rule. The order is `["a", "b"]`. A repeated pair is not a cycle.

```python
rollout_order(["c", "b", "a"], [("a", "c")]) == ["a", "b", "c"]
rollout_order(["d", "c", "b", "a"], [("a", "c"), ("b", "d")]) == ["a", "b", "c", "d"]
rollout_order(["z", "b", "a"], [("b", "a")]) == ["b", "a", "z"]
rollout_order(["😀", "Ａ"], []) == ["Ａ", "😀"]
```

`a` has to come before `c`. `b` has no dependency, so `b` may sit in more than one place. `["a", "b", "c"]` beats `["b", "a", "c"]` because `"a"` comes before `"b"`. It beats `["a", "c", "b"]` because `"b"` comes before `"c"`. `b` does not go first just because nothing blocks it.

`a` before `c`, and `b` before `d`, gives `["a", "b", "c", "d"]`. The two chains interleave by name. The order is not `["a", "c", "b", "d"]` and not `["b", "d", "a", "c"]`.

For `["z", "b", "a"]` with `b` before `a`, three orders are valid: `["b", "a", "z"]`, `["b", "z", "a"]`, and `["z", "b", "a"]`. The first wins. `"a"` comes before `"z"` once `b` is first. `z` was free from the start, and `a` becomes free only after `b`. `a` still comes before `z`. The input order `["z", "b", "a"]` is valid, and it loses.

`"Ａ"` before `"😀"` is the code-point order above. Both orders are valid when there is no dependency. The smaller first name wins.

These return `None`:

```python
rollout_order(["a", "b"], [("a", "b"), ("b", "a")]) is None
rollout_order(["a"], [("a", "a")]) is None
rollout_order(["a", "a"], []) is None
rollout_order(["a"], [("a", "b")]) is None
rollout_order(["a", "b"], [("b", "missing")]) is None
rollout_order(["a", "b", "c"], [("a", "b"), ("b", "c"), ("c", "a")]) is None
rollout_order(["a", "b", "c", "d"], [("a", "b"), ("b", "a"), ("b", "c")]) is None
```

The last call has a cycle between `a` and `b`, and `b` also has to come before `c`. `d` is free. The answer is still `None`, not a list that contains `d`.

## Constraints

- Leave the input data unchanged.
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
