# Write the sheet

Open this with any walkthrough. It is one idea from [Mithril](https://github.com/jackreichert/mithril): the code on the sheet should read as the sentence you say out loud. The moves before you code are [The drill](the-drill.md).

The shape of this page follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md). The tutor explains one idea and cites the library. A review of your sheet is a different Mithril skill.

## The short answer

Pass the tests. Keep each decision in one place. Name things so a first reading is the right reading. Add a piece only when its name hides a real idea. A comment records why.

That order is the write-time rule in [Constitution Article II](https://github.com/jackreichert/mithril/blob/main/CONSTITUTION.md#article-ii--code). [Theme 03, readable code](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md#the-idea-in-one-paragraph), teaches the same craft.

The library records two orders for Kent Beck's four rules.

[Clean Code's summary](https://github.com/jackreichert/mithril/blob/main/Resources/Books/Canon/01-Clean-Code.md) matches Article II: the tests pass, then no duplicated knowledge, then the code shows intent, then the fewest pieces. [Fowler's note on Beck's rules](https://github.com/jackreichert/mithril/blob/main/Resources/Articles/Martin-Fowler/05-Becks-Design-Rules.md) swaps the middle pair: intent, then no duplication. Fowler's page keeps intent ahead of a shared helper that would hide the idea. Theme 03 names Fowler and then states the Clean Code order. This lesson follows Article II, because that is what the framework does while you write.

When the two middle rules still pull apart, [Article I](https://github.com/jackreichert/mithril/blob/main/CONSTITUTION.md#article-i--conflict-precedence-the-tie-break-order) is the tie-break. A correct sheet comes before a shorter one. A readable sheet comes before a clever one.

## Why it matters

An interviewer reads the sheet once, while you talk. A name like `a` or `temp` makes them rebuild the algorithm from the loops. A helper that only renames three lines sends them out of the story. A comment that retells the next line goes stale. A missing why leaves a real choice looking like a typo. The tests can stay green through all of that. The interview still stalls.

## One example

Kata 15's walkthrough keeps the sort stable. The prompt's integer checks cannot see two equal values trade places. This version can pass those checks, and it still hides the idea:

```python
def f(a):
    b = list(a)  # copy the list
    for i in range(len(b)):
        for j in range(len(b) - 1):
            if b[j] >= b[j + 1]:  # swap when out of order
                b[j], b[j + 1] = b[j + 1], b[j]
    return b
```

`f`, `a`, `b`, `i`, and `j` carry no information. The comments retell the next line. `>=` trades equal neighbors, so the sort is unstable, and the sheet never says that was a choice.

The sheet in `katas/easy/bubble-sort/reference.py` is the same algorithm with the names the walk uses:

```python
def bubble_sort(values: list[int]) -> list[int]:
    ordered = list(values)
    for end in range(len(ordered) - 1, 0, -1):
        swapped = False
        for index in range(end):
            # A strict greater-than keeps equal values in their input order.
            if ordered[index] > ordered[index + 1]:
                ordered[index], ordered[index + 1] = ordered[index + 1], ordered[index]
                swapped = True
        if not swapped:
            break
    return ordered
```

`ordered`, `end`, and `swapped` are the story. The one comment is the decision the operator cannot say by itself. A function named `swap_neighbors` would add a name and a jump. The name would not hide a new idea. Leave the swap in the loop.

Bubble sort and insertion sort both ask whether a pair is out of order. That is similar text and two decisions. [Article II](https://github.com/jackreichert/mithril/blob/main/CONSTITUTION.md#article-ii--code) treats duplication as duplicated knowledge. Leave each comparison inside its own sort.

## The tension

[THEMES.md §XI](https://github.com/jackreichert/mithril/blob/main/THEMES.md#xi-map-of-cross-source-tensions) records two disagreements that show up on a sheet.

**How small a function should be.** Clean Code pushes toward many short functions. *A Philosophy of Software Design* measures depth: a small surface over a rich body. Length alone is never a reason to split. The resolution in that table, and in Article II, is to split when the new name genuinely abstracts. Keep the steps together when a reader would have to chase a chain of helpers to see one pass. [Article I](https://github.com/jackreichert/mithril/blob/main/CONSTITUTION.md#article-i--conflict-precedence-the-tie-break-order) puts the next reader's time ahead of a line-count preference.

[Article VII](https://github.com/jackreichert/mithril/blob/main/CONSTITUTION.md#article-vii--numeric-gates-opt-in-and-only-when-written-down) lists a function-length number. That number applies only after a repo writes the threshold down. This dojo has not.

**Whether a comment is a failure.** Clean Code calls a comment a failure to put the idea in the code. Ousterhout treats a comment as part of the design, and lists "the code documents itself" among the excuses. The same table's resolution, which Article II encodes: both reject a comment that retells the next line. Write the comment that records why, an invariant, or a contract the code cannot state. A missing why and a comment that repeats an assignment are the same kind of gap.

The library is silent on interview whiteboards as their own case. The same rules apply to a kata sheet. The tests in this repo are the "passes the tests" rule. They already exist. The sheet's job is to satisfy them in code a listener can follow.

## Where this lives

- Tutor shape: [skills/tutor.md](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md)
- Theme: [03 — Readable Code](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md)
- Write-time rules: [Article II](https://github.com/jackreichert/mithril/blob/main/CONSTITUTION.md#article-ii--code)
- Tie-break: [Article I](https://github.com/jackreichert/mithril/blob/main/CONSTITUTION.md#article-i--conflict-precedence-the-tie-break-order)
- Checklist the review skill encodes: [skills/code-quality.md](https://github.com/jackreichert/mithril/blob/main/skills/code-quality.md)
- The disagreement map: [THEMES.md §XI](https://github.com/jackreichert/mithril/blob/main/THEMES.md#xi-map-of-cross-source-tensions)

These pages are the library's summaries. The books are the authority for the books' own wording.

- Clean Code, chapters 2, 3, 4, and 12. Names, functions, comments, and Beck's four rules in the order Article II uses. [Summary](https://github.com/jackreichert/mithril/blob/main/Resources/Books/Canon/01-Clean-Code.md).
- *A Philosophy of Software Design*, chapters 4 and 9 for depth, chapters 12–15 for comments. [Summary](https://github.com/jackreichert/mithril/blob/main/Resources/Books/Canon/06-A-Philosophy-of-Software-Design.md).
- Fowler's bliki page on Beck's design rules, which uses the other middle order. [Summary](https://github.com/jackreichert/mithril/blob/main/Resources/Articles/Martin-Fowler/05-Becks-Design-Rules.md).

## Read next

[Theme 04](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/04-Smells-Refactoring-and-Legacy-Rescue.md) names the surface signals this judgment detects, and the small behavior-preserving moves that answer them. Fowler's *Refactoring*, chapter 3, is the smell catalog that theme points at. The library's summary of that book is [here](https://github.com/jackreichert/mithril/blob/main/Resources/Books/Canon/05-Refactoring.md).

## Check

On the bubble-sort sheet, the comparison is `>`. What goes wrong if you change it to `>=` and delete the comment? What goes wrong if you move the three swap lines into a function called `swap_neighbors`?
