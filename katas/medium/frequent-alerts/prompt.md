# Frequent alerts

Return up to `k` distinct alert names, most frequent first.

## What the order is

Count how many times each name occurs. Names are case-sensitive. `"B"` and `"b"` are different names. Do not merge them.

Rank by count, highest count first. When two names have the same count, the smaller name comes first. Compare names by Unicode code point, from left to right. If one name is a prefix of the other, the shorter name is smaller. `"ap"` comes before `"api"`. `"app"` comes before `"apple"`.

The same comparison decides who is cut off when `k` lands inside a tie. The smaller names in that tie take the remaining slots. A larger name with the same count is left out.

This order is not the order names first appear in the log. It is not alphabetical when the counts differ. A name that occurs more often comes first even when its code points are larger.

Code points are the Unicode numbers of the characters, not JavaScript's UTF-16 units. `"Ａ"` is U+FF21. `"😀"` is U+1F600. U+FF21 is smaller, so `"Ａ"` comes before `"😀"` when the counts match. In JavaScript, `"Ａ" < "😀"` is false, because `<` compares 16-bit units and the emoji starts with a unit smaller than U+FF21. Do not use that comparison.

You may sort the distinct names. A full sort of those names is acceptable.

## Contract

```python
def frequent_alerts(alerts: list[str], k: int) -> list[str]:
```

```javascript
export function frequentAlerts(alerts, k) {}
```

Return at most `k` names, in the rank order above. If fewer than `k` distinct names occur, return all of them in that order. Do not pad the list.

Return `[]` for an empty log or for `k` of 0. Raise `ValueError` for a negative `k`, even when the log is empty.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```python
frequent_alerts(["a", "b", "a", "c", "b", "a"], 2) == ["a", "b"]
frequent_alerts(["b", "a"], 2) == ["a", "b"]
frequent_alerts(["a", "a", "b", "b", "c"], 1) == ["a"]
frequent_alerts(["a"], 0) == []
frequent_alerts([], 3) == []
```

`a` occurs three times, `b` twice, and `c` once. The first two are `a`, then `b`. In `["b", "a"]` each name occurs once, so the smaller name `a` comes first. The log listed `b` first. That is not the rank order.

In the third call, `a` and `b` both occur twice. One slot is open. `a` wins the tie. `b` is left out even though its count matches.

```python
frequent_alerts(["c", "b", "a"], 3) == ["a", "b", "c"]
frequent_alerts(["bb", "a", "bb", "a", "ccc"], 2) == ["a", "bb"]
frequent_alerts(["a", "a"], 5) == ["a"]
frequent_alerts(["B", "b", "b"], 2) == ["b", "B"]
frequent_alerts(["app", "api", "ap", "app"], 2) == ["app", "ap"]
frequent_alerts(["😀", "Ａ"], 1) == ["Ａ"]
```

`c`, `b`, and `a` each occur once. The rank order is `a`, `b`, `c`, not the input order.

`a` and `bb` each occur twice. `ccc` occurs once. The tie between `a` and `bb` goes to `a`, because the first character `a` is a smaller code point than `b`. The result is `["a", "bb"]`, not `["bb", "a"]`.

`["a", "a"]` with five slots returns `["a"]`. There is only one distinct name. The list is not padded out to five.

`"b"` occurs twice and `"B"` occurs once. Count wins, so `"b"` comes first. They stay two names. The result is `["b", "B"]`, not `["b"]` and not `["B", "b"]`.

`app` occurs twice. `api` and `ap` occur once each. The first slot is `app`. The second slot is the tie between `ap` and `api`. `ap` is a prefix of `api`, so `ap` is smaller and takes the slot. `api` is cut off. The result is `["app", "ap"]`, not `["app", "api"]`.

`"Ａ"` and `"😀"` each occur once. One slot is open. `"Ａ"` wins on code point, not on JavaScript's `<`.

`frequent_alerts(["a"], -1)` raises.

## Constraints

- Leave the input data unchanged.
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
