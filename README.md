# Algo Ninja

[Practice in your browser](https://algo.ninja/) · [Browser setup and backups](web/README.md)

Coding katas for a job search. Each kata has a prompt, a blank worksheet, tests, an idea lecture, and a walkthrough you open when you want the code. The worksheet is `solution.py` or `solution.js`.

The set follows the category map on [AlgoExpert](https://www.algoexpert.io/questions) and the pattern groups in the [Blind 75](https://neetcode.io/practice/practice/blind75). Prompts and tests here are original. The algorithms are the standard ones those lists use. Nothing in this repo is copied from those sites.

The practice method is the one in [AlgoExpert and Technical Interviews](https://jackreichert.com/2023/06/23/algoexpert-and-technical-interviews/): about half an hour, walk the prompt, compare a slow solution and a better one by time and memory, then code. If you get stuck, take one hint. If you are still stuck, read the walkthrough, close it, and solve the worksheet again. That essay's working number was about 25 problems before the patterns started to show up in real interviews, and about 50 before they felt comfortable. This set is a cold start: you meet an idea on a small problem, then you build the structure, then you use it. Fluency comes from the drill, timed or not, and from solving a kata again on a blank sheet.

## How to work

Work in this directory. Run `uv sync` once. Then:

```bash
uv run dojo next
uv run dojo show 01
```

`show` prints when you last solved it, the paths of the prompt and both solution files, then the prompt. The same text is `katas/easy/phrase-palindrome/prompt.md`. A kata you have not solved prints `Last solved: never`.

Write your code in `katas/easy/phrase-palindrome/solution.py`. Save that file. Run:

```bash
uv run dojo test 01
```

The same kata in JavaScript is `solution.js`:

```bash
uv run dojo test 01 --lang js
```

To compare your sheet with the reference as well as the tests:

```bash
uv run dojo submit 01
uv run dojo submit 01 --lang js
```

`submit` runs the same tests. Each call also runs on the reference. The results have to match. The lesson stays closed. A result the tests accept can still fail here when it differs from the reference. `dojo check` runs the tests on the reference only.

The tests call the function in the prompt. A passing `dojo submit` marks that language solved on this machine. `dojo test` and `dojo grade` do not. Python and JavaScript are tracked separately. The mark lives in `.dojo/`, which git ignores.

To put one kata back to open, clear that mark. The sheet stays as it is, and archived attempts stay.

```bash
uv run dojo clear 01
uv run dojo clear 01 --lang py
```

Say the slow version, its cost, and a better version before you type. Those moves are [The drill](lessons/the-drill.md). The names come from [Mithril](https://github.com/jackreichert/mithril). When you want the idea before you code, read `lesson.md`. It says what the object is, why it is worth having, and where it is used. The first lines say whether that lecture names the move that solves the kata.

```bash
uv run dojo lesson 41
```

When the tests pass, the command prints follow-up questions. Answer them out loud. Then read `walkthrough.md`. That write-up has three parts: the problem and the gotchas, the other solutions, and the code. Every walkthrough ends with a pointer to [Write the sheet](lessons/write-the-sheet.md), a short lesson on names, depth, and comments. Then:

```bash
uv run dojo next
```

### Which file

| File | What you do with it |
|---|---|
| `prompt.md` | Read the question. |
| `lesson.md` | The idea lecture. `dojo lesson 41` prints it. If the top says the lecture gives away the answer, it names the move. |
| `solution.py` | Python sheet. The tests load it. |
| `stub.py` | Leave it. It stays blank. `dojo redo` copies it over `solution.py`. |
| `solution.js` | JavaScript sheet. `dojo test 01 --lang js` loads it. |
| `stub.js` | Leave it. `dojo redo` copies it over `solution.js` too. `--lang` restores one language. |
| `hints.md` | Leave it closed. `dojo hint 01` prints one nudge. |
| `test_kata.py` | Leave it. These are the Python checks. |
| `test_kata.js` | Leave it. These are the JavaScript checks. |
| `walkthrough.md` | Open after you have a solution, or when you want the code. Part 1 is the problem and the gotchas. Part 2 walks the solutions. Part 3 is the code. The code is Python. |
| `lessons/write-the-sheet.md` | How the sheet should read: names, depth, and comments. Open it with any walkthrough. |
| `interview.md` | Sort katas only. Say it while you write the sheet. Open it with the lesson. |
| `reference.py` | Leave it closed. `dojo check` runs the tests on it. `dojo submit` compares your calls with it. |
| `reference.js` | Leave it closed. Same commands with `--lang js`. |

A print in `stub.py` does not run. The tests never import that file.

### Prints

`dojo test` runs pytest, and pytest holds stdout. A `print` inside your function shows up in the failure report when a test fails. A passing test stays quiet. Put the print on a path the test calls, and save `solution.py` before you run the test.

### When you are stuck

```bash
uv run dojo hint 01
uv run dojo hint 01 --all
```

Each hint is one nudge. The walkthrough stays closed. If you still want the lesson, read `walkthrough.md`, close it, and solve the kata again:

```bash
uv run dojo redo 01
uv run dojo redo 01 --lang py
uv run dojo redo 01 --lang js
```

`redo` and `reset` are the same command. Each archives a sheet under `.dojo/attempts/` when it differs from the stub, adds a line to `.dojo/attempts.jsonl`, then restores the blank sheet and closes the hints. With no `--lang`, both languages are restored. `--lang py` or `--lang js` restores that language only. `dojo list` keeps `solved` after a passing sheet is archived. The sheet itself stays blank. `dojo attempts 01` lists those sheets.

## Get sharp

```bash
uv run dojo drill
uv run dojo drill --untimed
uv run dojo drill --pair
uv run dojo drill --pair --untimed
uv run dojo grade
uv run dojo hint 01
uv run dojo hint 01 --all
uv run dojo redo 01
uv run dojo redo 01 --lang js
uv run dojo patterns
uv run dojo next --pattern "dynamic programming"
```

`drill` starts a round and prints a four-step talk track. One kata uses that kata's minute budget. `--pair` takes the next two open katas and caps a timed round at 45 minutes. `--untimed` keeps the same round and drops the clock and the budget. `grade` runs the tests. A timed round also reports the clock. An untimed round does not. A passing grade does not mark the kata solved.

`hint` reveals one of three nudges. The walkthrough stays closed. `dojo hint 01 --all` opens the three nudges. `redo` archives each current sheet when it differs from the stub, adds a line to `.dojo/attempts.jsonl`, then copies the stub back and closes the hints. `dojo redo 01` does that for Python and JavaScript. `dojo redo 01 --lang js` restores JavaScript only. `reset` is the same command. A passing sheet counts as one solve. `dojo list` keeps `solved` while that sheet is blank.

When one kata passes, the command prints the follow-up questions. Answer them out loud. Then open the lesson.

## Catalog

`order` in `meta.json` is the course position. `dojo next` walks that order. A kata lives in `katas/easy`, `katas/medium`, `katas/hard`, or `katas/very-hard`, under its slug. Reordering changes `order` and leaves the folder where it is.

| Id | Kata | Pattern | Level | Minutes |
|---|---|---|---|---|
| 01 | Phrase palindrome | two pointers | easy | 15 |
| 02 | Subsequence | two pointers | easy | 15 |
| 03 | Squared sorted | two pointers | easy | 15 |
| 04 | Widest hold | two pointers | medium | 20 |
| 05 | Caught rain | two pointers | medium | 25 |
| 06 | Products aside | arrays | medium | 25 |
| 07 | Best stretch | dynamic programming | medium | 20 |
| 08 | Lone signal | bits | easy | 15 |
| 87 | Dock light | state machine | easy | 15 |
| 88 | Live tally | state machine | easy | 20 |
| 89 | Route card | state machine | medium | 30 |
| 09 | Plain stack | design / stack | easy | 20 |
| 10 | Ring queue | design / queue | easy | 25 |
| 11 | Singly list | design / linked list | easy | 25 |
| 12 | Chain map | design / hash table | medium | 35 |
| 13 | Minimum heap | design / heap | medium | 30 |
| 14 | Bracket match | stack | easy | 15 |
| 15 | Bubble sort | sorting | easy | 15 |
| 16 | Selection sort | sorting | easy | 15 |
| 17 | Insertion sort | sorting | easy | 20 |
| 18 | Merge sort | sorting | medium | 30 |
| 19 | Merge blocks | intervals | medium | 20 |
| 20 | Splice block | intervals | medium | 25 |
| 21 | Thin schedule | intervals | medium | 25 |
| 22 | Unmakeable change | greedy | easy | 20 |
| 23 | Three sum | two pointers | medium | 30 |
| 24 | First unique | hash map | easy | 15 |
| 25 | Pair sum | hash map | easy | 15 |
| 26 | Grouped labels | hash map | medium | 25 |
| 27 | Unique window | sliding window | medium | 25 |
| 28 | Covering window | sliding window | hard | 35 |
| 29 | Plain search | binary search | easy | 15 |
| 30 | Rotated search | binary search | medium | 25 |
| 31 | Ferry load | search / answer | medium | 30 |
| 32 | Minimum stack | design / stack | medium | 25 |
| 33 | Warmer span | monotonic stack | medium | 25 |
| 34 | Bar span | monotonic stack | hard | 30 |
| 35 | Window peaks | monotonic deque | hard | 30 |
| 36 | Reverse relay | linked list | easy | 20 |
| 37 | Doubly list | design / linked list | medium | 30 |
| 38 | Relay cycle | linked list | easy | 20 |
| 39 | Merge relays | linked list | easy | 20 |
| 40 | Recent cache | design / LRU | medium | 35 |
| 41 | Plain tree | design / binary tree | easy | 25 |
| 42 | Leaf totals | binary tree | easy | 20 |
| 43 | Row bands | tree bfs | easy | 20 |
| 44 | Search tree | design / search tree | medium | 35 |
| 45 | Even tree | design / search tree | hard | 40 |
| 46 | Closest value | binary search tree | easy | 20 |
| 47 | Ordered tree | binary search tree | medium | 25 |
| 48 | Common lead | binary tree | medium | 25 |
| 49 | Bent path | binary tree | hard | 30 |
| 50 | Flat tree | binary tree | medium | 30 |
| 51 | Prefix tree | trie | medium | 30 |
| 52 | Grid distance | graph bfs | medium | 25 |
| 53 | Mold spread | graph bfs | medium | 25 |
| 54 | Open wings | grid graph | medium | 25 |
| 55 | Quarter turn | matrix | medium | 20 |
| 56 | Rollout order | topological sort | medium | 30 |
| 57 | Strong circles | graph | hard | 35 |
| 58 | Union find | design / union find | medium | 25 |
| 59 | Extra road | graphs / union find | medium | 25 |
| 60 | Lightest span | graphs / union find | medium | 30 |
| 61 | Heap sort | sorting | medium | 30 |
| 62 | Kth largest | heap / top-k | medium | 20 |
| 63 | Frequent alerts | heap / top-k | medium | 25 |
| 64 | Running median | heap | hard | 30 |
| 65 | Minimum rooms | sweep / heap | medium | 25 |
| 66 | Short codes | heap | medium | 25 |
| 67 | Quick sort | sorting | medium | 30 |
| 68 | Counting sort | sorting | medium | 25 |
| 69 | Radix sort | sorting | medium | 30 |
| 70 | Bucket sort | sorting | medium | 25 |
| 71 | Needle scan | string search | medium | 30 |
| 72 | Power set | backtracking | medium | 30 |
| 73 | Nest pairs | backtracking | medium | 25 |
| 74 | Orderings | backtracking | medium | 30 |
| 75 | Letter path | backtracking | medium | 30 |
| 76 | Quiet sum | dynamic programming | medium | 25 |
| 77 | Rising run | dynamic programming | medium | 30 |
| 78 | Fewest coins | dynamic programming | medium | 30 |
| 79 | Even pack | dynamic programming | medium | 25 |
| 80 | Common thread | dynamic programming | medium | 30 |
| 81 | Edit span | dynamic programming | medium | 30 |
| 82 | Maybe set | design / bloom | medium | 25 |
| 83 | Cheapest route | graph dijkstra | medium | 35 |
| 84 | Refund route | graph bellman-ford | hard | 35 |
| 85 | Guided route | graph a-star | hard | 40 |
| 86 | Pipe flow | graph flow | hard | 40 |
| 90 | Sorted pair | two pointers | easy | 20 |
| 91 | Four sum | two pointers | medium | 30 |
| 92 | Lower bound | binary search | easy | 20 |
| 93 | Rotated minimum | binary search | medium | 30 |
| 94 | Split load | search / answer | medium | 30 |
| 95 | Ring greater | monotonic stack | medium | 30 |
| 96 | Short cover | sliding window | hard | 40 |
| 97 | Block reverse | linked list | medium | 30 |
| 98 | Merge lanes | heap | hard | 40 |
| 99 | Stale cache | design / cache | very-hard | 50 |
| 100 | Tree width | binary tree | medium | 30 |
| 101 | Zigzag rows | tree bfs | medium | 30 |
| 102 | Drop key | binary search tree | hard | 40 |
| 103 | Shape rebuild | binary tree | hard | 40 |
| 104 | Wild prefix | trie | medium | 30 |
| 105 | Toll maze | graph bfs | medium | 30 |
| 106 | Gate times | graph bfs | medium | 30 |
| 107 | Sealed region | grid graph | medium | 30 |
| 108 | Spiral read | matrix | medium | 30 |
| 109 | Alien order | topological sort | very-hard | 50 |
| 110 | Bridge roads | graph | very-hard | 50 |
| 111 | Friend groups | graphs / union find | medium | 30 |
| 112 | Wire span | graph | hard | 40 |
| 113 | Order pick | sorting | medium | 30 |
| 114 | Band median | heap | very-hard | 50 |
| 115 | Roll hash | string search | medium | 30 |
| 116 | Same span | string search | medium | 30 |
| 117 | Choice set | backtracking | medium | 30 |
| 118 | Digit words | backtracking | medium | 30 |
| 119 | Mixed orders | backtracking | medium | 30 |
| 120 | Board words | backtracking | very-hard | 50 |
| 121 | Ring stretch | dynamic programming | medium | 30 |
| 122 | Long rise | dynamic programming | hard | 40 |
| 123 | Coin ways | dynamic programming | medium | 30 |
| 124 | Sign ways | dynamic programming | medium | 30 |
| 125 | Shared span | dynamic programming | medium | 30 |
| 126 | One edit | two pointers | easy | 20 |
| 127 | Stop budget | graph bellman-ford | very-hard | 50 |
| 128 | All pairs | graph | hard | 40 |
| 129 | Team match | graph | very-hard | 50 |
| 130 | Link copy | linked list | hard | 40 |
| 131 | Rank key | binary search tree | medium | 30 |
| 132 | Side view | tree bfs | medium | 30 |
| 133 | Jump reach | greedy | medium | 30 |
| 134 | Fewest jumps | greedy | medium | 30 |
| 135 | One trade | dynamic programming | easy | 20 |
| 136 | House circle | dynamic programming | medium | 30 |
| 137 | Cool down | dynamic programming | medium | 30 |
| 138 | Digit ways | dynamic programming | medium | 30 |
| 139 | Word break | dynamic programming | medium | 30 |
| 140 | Square sums | dynamic programming | medium | 30 |
| 141 | Long palindrome | dynamic programming | medium | 30 |
| 142 | Palindrome count | dynamic programming | medium | 30 |
| 143 | Palindrome cuts | dynamic programming | very-hard | 50 |
| 144 | Weave text | dynamic programming | very-hard | 50 |
| 145 | Counted thread | dynamic programming | very-hard | 50 |
| 146 | Pattern match | dynamic programming | very-hard | 50 |
| 147 | Star match | dynamic programming | very-hard | 50 |
| 148 | Balloon burst | dynamic programming | very-hard | 50 |
| 149 | Chain cost | dynamic programming | very-hard | 50 |
| 150 | Egg trials | dynamic programming | very-hard | 50 |
| 151 | Dungeon path | dynamic programming | very-hard | 50 |
| 152 | Biggest square | dynamic programming | medium | 30 |
| 153 | Filled rectangle | dynamic programming | very-hard | 50 |
| 154 | Path count | dynamic programming | easy | 20 |
| 155 | Blocked paths | dynamic programming | medium | 30 |
| 156 | Cheap path | dynamic programming | medium | 30 |
| 157 | Cherry run | dynamic programming | very-hard | 50 |
| 158 | Queen board | backtracking | hard | 40 |
| 159 | Grid fill | backtracking | very-hard | 50 |
| 160 | Sum picks | backtracking | medium | 30 |
| 161 | Word ladder | graph bfs | very-hard | 50 |
| 162 | Two oceans | graph bfs | medium | 30 |
| 163 | Ticket loop | graph | very-hard | 50 |
| 164 | Desk calc | stack | medium | 30 |
| 165 | Nested calc | stack | hard | 40 |
| 166 | Drop digits | stack | medium | 30 |
| 167 | Rock crash | stack | medium | 30 |
| 168 | Fit block | dynamic programming | hard | 40 |
| 169 | Keep apart | greedy | medium | 30 |
| 170 | Fleet time | stack | medium | 30 |
| 171 | Straight hand | greedy | medium | 30 |
| 172 | Fair shares | greedy | medium | 30 |
| 173 | Gas loop | greedy | medium | 30 |
| 174 | Majority mark | arrays | easy | 20 |
| 175 | Next order | arrays | medium | 30 |
| 176 | Missing positive | arrays | hard | 40 |
| 177 | Zero rows | matrix | medium | 30 |
| 178 | Life step | matrix | medium | 30 |
| 179 | Consecutive run | hash map | medium | 30 |
| 180 | Band sum | hash map | medium | 30 |
| 181 | Product run | dynamic programming | medium | 30 |
| 182 | Fee stretch | dynamic programming | medium | 30 |
| 183 | Two deals | dynamic programming | very-hard | 50 |
| 184 | Shared slots | intervals | medium | 30 |
| 185 | Calendar book | intervals | medium | 30 |
| 186 | Skyline | sweep / heap | very-hard | 50 |
| 187 | Twin median | binary search | very-hard | 50 |
| 188 | Bit counts | bits | easy | 20 |
| 189 | Range sums | binary indexed tree | hard | 40 |
| 190 | Reverse pairs | sorting | hard | 40 |
| 191 | Hull points | geometry | very-hard | 50 |
| 192 | Expression ways | dynamic programming | hard | 40 |
| 193 | Max chunks | greedy | medium | 30 |
| 194 | Wiggle sort | sorting | medium | 30 |
| 195 | Largest number | sorting | medium | 30 |
| 196 | Queue rebuild | greedy | medium | 30 |
| 197 | Min arrows | intervals | medium | 30 |
| 198 | Meeting free | intervals | easy | 20 |
| 199 | Task gaps | greedy | medium | 30 |
| 200 | Text justify | strings | hard | 40 |

01–08 are the first scans: a phrase, a subsequence, squared values, two water problems, a product of the other values, one running stretch, and a lone signal.

Dock light, live tally, and route card come next. Their ids are 87, 88, and 89. A state machine is one current mode and a rule for the next input. Dock light only changes mode. Live tally also folds a total. Route card reads the rules from the input, so a new mode is another row. `uv run dojo next --pattern "state machine"` walks those three.

09–13 are the containers you build on a list: a plain stack, a ring queue, a singly linked list, a chain map, and a minimum heap. Each of those worksheets rejects the library structure.

14 is brackets. It spends the stack from kata 09. The openers still waiting have no fixed bound, so one mode is not enough.

15–18 are the first sorts you write by hand: bubble, selection, insertion, and merge. The later sorts wait until the idea they use is already in the set. The heap is kata 13.

19–28 are intervals, coins, and maps: merge, splice, a thin schedule, unmakeable change, three sum, first unique, pair sum, grouped labels, a unique window, and a covering window. The chain map is kata 12.

29–35 are search and stacks: plain search, a rotated list, the ferry, a minimum stack, warmer days, the widest bar span, and window peaks. The plain stack is kata 09. The minimum stack adds a constant-time minimum.

36–40 are lists and a cache. The singly list is kata 11. Relay cycle, kata 38, is the short one. The walkthrough also covers where the cycle starts. The doubly list is kata 37, and the cache is kata 40.

41 is a plain binary tree. You attach a left child and a right child, then list the nodes in order and report the height.

42–51 are the walks and the trees that keep an order: leaf totals, row bands, a search tree, a balanced tree, the closest value, an ordered-tree check, a common lead, a bent path, a flat encoding, and a prefix tree. The plain tree is kata 41. The ring queue is kata 10.

52–55 are grids: distance, mold, open wings, and a quarter turn.

56–60 are a rollout order, strong circles, union-find, the extra road, and the lightest span. Union-find is kata 58.

61–66 use the heap from kata 13: heap sort, the kth largest, frequent alerts, a running median, minimum rooms, and short codes.

67–71 are the remaining sorts and a needle scan: quick, counting, radix, and bucket, then the border scan. Each sort folder has `interview.md`, the lines to say while you write the sort. Start them with `uv run dojo next --pattern sorting`. Python's `sorted` is Timsort. These worksheets do not accept a call to it.

72–75 are choices you build one step at a time: the power set, nest pairs, every ordering, and a letter path.

76–81 are one-row decisions: a quiet sum, a rising run, the fewest coins, an even pack, a common thread, and an edit span. Best stretch, kata 07, is the early running total and carries the same pattern name, so `dojo next --pattern "dynamic programming"` includes it.

82 is a maybe-set.

83–86 are routes: the cheapest toll, a refund that can loop, a guided walk, and pipe flow. After pipe flow, read [When to stop](lessons/when-to-stop.md).

90–200 are a second pass. They sit after pipe flow, so `dojo next` still walks the open kata with the smallest `order` in the first course. The new set repeats earlier ideas under a tighter bound or a different shape, then adds classics that were not in 01–89. Very-hard katas live in `katas/very-hard`. Ids 01–89 were not renumbered.

Say the slow version, then the cost, then the better version, before you write code. `uv run dojo drill --pair` is the 45-minute shape.

## System design

System design is a second catalog. It is not part of `dojo next` or `dojo test`.

The map is [system-designs/README.md](system-designs/README.md). Twenty cases, in study order. Each folder adds one difficulty. The last three are decisions about a system that is already running. The prompts and the answers are original. A product sheet opens with one vague line. An operational sheet asks you to sketch first. You ask the clarifying questions, then you design.

Each folder has `question.md` and `answers.md`. The answers file locks the clarifying questions, then gives a basic design, an advanced one, and the principles that design uses. The lessons for those names are one page each, under [system-designs/principles/](system-designs/principles/), listed from [system-designs/principles.md](system-designs/principles.md). They come from [Mithril](https://github.com/jackreichert/mithril): queues, locks, load spreading, and the failure patterns around them. The tool names are the services a cloud sells for that mechanism.

## Commands

```bash
uv run dojo list          # catalog, with a Python column and a JavaScript column
uv run dojo patterns      # open and solved counts by pattern and language
uv run dojo next          # first open kata, skipping a blank redo
uv run dojo show 01       # last solved, paths of the prompt and both sheets, then the prompt
uv run dojo lesson 41     # idea lecture. The top says if it names the move
uv run dojo attempts      # every archived sheet
uv run dojo attempts 01   # one kata, oldest first
uv run dojo attempts 01 2 # print the second archived sheet
uv run dojo test 01       # pytest against your solution.py. A pass does not mark it solved
uv run dojo test 01 --lang js   # node tests against your solution.js
uv run dojo submit 01     # same tests, match the reference, and mark this language solved
uv run dojo submit 01 --lang js
uv run dojo clear 01      # clear the solved mark. The sheet stays
uv run dojo clear 01 --lang py
uv run dojo test          # every Python worksheet, including the ones you have not started
uv run dojo check         # prove the Python reference solutions still pass
uv run dojo check --lang js     # prove the JavaScript reference solutions still pass
uv run dojo drill         # start a timed round
uv run dojo drill --untimed
uv run dojo grade         # test that round
uv run pytest             # layout checks only; stubs stay blank
```

## Layout

```text
katas/easy/phrase-palindrome/
  prompt.md         # the question
  lesson.md         # what it is, why it matters, how it is used
  solution.py       # Python sheet
  stub.py           # the blank Python sheet, restored by `dojo redo`
  solution.js       # JavaScript sheet
  stub.js           # the blank JavaScript sheet, restored by `dojo redo`
  hints.md          # three nudges, opened by `dojo hint`
  test_kata.py      # Python checks
  test_kata.js      # JavaScript checks
  walkthrough.md    # lesson, after you solve
  reference.py      # Python solution, used by `dojo check`
  reference.js      # JavaScript solution, used by `dojo check --lang js`
  meta.json         # id, slug, difficulty, and order
```

`lessons/write-the-sheet.md` sits beside `katas/`. It is the craft lesson on names, depth, and comments. Every walkthrough links to it.

Tests load `solution.py`, or `solution.js` when you pass `--lang js`. `uv run dojo check` sets `DOJO_REFERENCE=1` and loads the reference file instead. `uv run dojo submit` sets `DOJO_SUBMIT=1`. The tests still call your sheet, and each call is also checked against the reference. See [How to work](#how-to-work) for the edit loop.

## Requirements

Python 3.11 or newer. This repo pins 3.13 in `.python-version`. `uv sync` installs pytest and the `dojo` command. JavaScript worksheets need Node 20 or newer. Node's built-in test runner runs them. There are no JavaScript dependencies to install.
