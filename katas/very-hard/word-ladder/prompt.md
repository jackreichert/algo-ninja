# Word ladder

Change one letter at a time. Every word after `begin` must be in `words`. `begin` itself counts even when it is not in `words`. Return the number of words in the shortest chain from `begin` to `end`, including both ends. Return 0 when `end` is not reachable. `end` has to be in `words` for a chain to exist.

The result is a length, not the list of words. A chain of `begin` already equal to `end`, with `end` in `words`, has length 1. Leave `words` unchanged.

## Contract

```python
def word_ladder(begin: str, end: str, words: list[str]) -> int:
```

```javascript
export function wordLadder(begin, end, words) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
word_ladder("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]) == 5
word_ladder("hit", "cog", ["hot", "dot", "dog", "lot", "log"]) == 0
word_ladder("a", "c", ["c"]) == 2
```

`hit, hot, dot, dog, cog` is five words. Other chains are no shorter. Drop `cog` from the dictionary and the end is absent, so the answer is 0, not the length of a chain that stops at `log`. `"a"` to `"c"` is one change, and the chain holds both words, so the length is 2.

## Constraints

- Words in one call share a length. Letters are lowercase.
- One step changes exactly one letter, and the result must be in `words` or be the start.
- `end` must occur in `words`. Otherwise the answer is 0.

## In the interview

A depth-first search can find a chain and still miss the shortest one. Why does a breadth-first search stop at the first time it writes `end`?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 161
```
