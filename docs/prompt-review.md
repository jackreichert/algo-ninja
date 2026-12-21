# QA-001 · Coding prompt review

Reviewed the 200 catalog entries from `a2ad1ea` and the prompt corrections in `8d7c03e`. The table follows catalog order. Each link leads to the full contract, including both language signatures. The example column records an expected boundary or representative outcome. List arguments use array notation. State transitions remain single scenarios.

The review checked public call names against both starters and considered ordering, duplicates, empty inputs, object identity and invalid operations where applicable. Named algorithm exercises retain required methods. The revised interview questions ask about observable behavior and tradeoffs. Choosing either language is sufficient.

The baseline browser parity run matched 5,334 native outcomes across both languages using reference and blank fixtures. That run checks the runners. The independent output comparison matched all 741 literal prompt calls against Python assertions and JavaScript reference results at `8d7c03e`. The 27 remaining exercises use class or node scenarios and were reviewed by reading the state changes. The comparison does not establish correctness for every possible input.

| ID and prompt | Inputs in starter | Output or operation | Boundary or example | Mutation | Spoiler review |
|---|---|---|---|---|---|
| [01 phrase-palindrome](../katas/easy/phrase-palindrome/prompt.md) | `text` | `bool` | `"" → True` | Immutable | Revised wording |
| [02 subsequence](../katas/easy/subsequence/prompt.md) | `values, sequence` | `bool` | `[], [1] → False` | Read only | Clear |
| [03 squared-sorted](../katas/easy/squared-sorted/prompt.md) | `values` | `list[int]` | `[] → []` | Read only | Clear |
| [04 widest-hold](../katas/medium/widest-hold/prompt.md) | `heights` | `int` | `[5] → 0` | Read only | Clear |
| [05 caught-rain](../katas/medium/caught-rain/prompt.md) | `heights` | `int` | `[1, 2, 3] → 0` | Read only | Clear |
| [06 products-aside](../katas/medium/products-aside/prompt.md) | `values` | `list[int]` | `[] → []` | Read only | Clear |
| [07 best-stretch](../katas/medium/best-stretch/prompt.md) | `values` | `int` | `[4] → 4` | Read only | Clear |
| [08 lone-signal](../katas/easy/lone-signal/prompt.md) | `signals` | `int` | `[4] → 4` | Read only | Clear |
| [87 dock-light](../katas/easy/dock-light/prompt.md) | `events` | `str or None` | `[] → 'red'` | Read only | Clear |
| [88 live-tally](../katas/easy/live-tally/prompt.md) | `events` | `int or None` | `[] → 0` | Read only | Clear |
| [89 route-card](../katas/medium/route-card/prompt.md) | `start, accept, moves, marks` | `bool` | `"in", ["in"], [], "" → True` | Read only | Clear |
| [09 plain-stack](../katas/easy/plain-stack/prompt.md) | `PlainStack` | `push, pop, top, is_empty, size` | `Empty stack → pop raises` | Update instance | Clear |
| [10 ring-queue](../katas/easy/ring-queue/prompt.md) | `RingQueue` | `enqueue, dequeue, front, size, is_empty, is_full` | `Capacity zero → construction raises` | Update instance | Clear |
| [11 singly-list](../katas/easy/singly-list/prompt.md) | `SinglyList` | `append, prepend, delete, to_list` | `Delete sole node → empty reusable list` | Update instance | Clear |
| [12 chain-map](../katas/medium/chain-map/prompt.md) | `ChainMap` | `put, get, delete, has, size` | `Replace key → new value, same size` | Update instance | Clear |
| [13 min-heap](../katas/medium/min-heap/prompt.md) | `MinHeap` | `push, pop, peek, size` | `Push two equal minima, pop one → other remains` | Update instance | Clear |
| [14 bracket-match](../katas/easy/bracket-match/prompt.md) | `text` | `bool` | `"" → True` | Immutable | Clear |
| [15 bubble-sort](../katas/easy/bubble-sort/prompt.md) | `values` | `list[int]` | `[] → []` | Read only | Required method |
| [16 selection-sort](../katas/easy/selection-sort/prompt.md) | `values` | `list[int]` | `[3, 3, 1] → [1, 3, 3]` | Read only | Required method |
| [17 insertion-sort](../katas/easy/insertion-sort/prompt.md) | `values` | `list[int]` | `[2, 2, 1] → [1, 2, 2]` | Read only | Required method |
| [18 merge-sort](../katas/medium/merge-sort/prompt.md) | `values` | `list[int]` | `[2, 2, 1] → [1, 2, 2]` | Read only | Required method |
| [19 merge-blocks](../katas/medium/merge-blocks/prompt.md) | `blocks` | `list[tuple[int, int]]` | `[] → []` | Read only | Clear |
| [20 splice-block](../katas/medium/splice-block/prompt.md) | `blocks, block` | `list[tuple[int, int]]` | `[], [1, 2] → [(1, 2)]` | Read only | Clear |
| [21 thin-schedule](../katas/medium/thin-schedule/prompt.md) | `blocks` | `int` | `[[1, 2], [2, 3]] → 1` | Read only | Clear |
| [22 unmakeable-change](../katas/easy/unmakeable-change/prompt.md) | `coins` | `int` | `[] → 1` | Read only | Clear |
| [23 three-sum](../katas/medium/three-sum/prompt.md) | `values` | `list[list[int]]` | `[] → []` | Read only | Clear |
| [24 first-unique](../katas/easy/first-unique/prompt.md) | `text` | `str or None` | `"" → None` | Immutable | Clear |
| [25 pair-sum](../katas/easy/pair-sum/prompt.md) | `values, target` | `list[int] or None` | `[], 0 → None` | Read only | Clear |
| [26 grouped-labels](../katas/medium/grouped-labels/prompt.md) | `words` | `list[list[str]]` | `[] → []` | Read only | Clear |
| [27 unique-window](../katas/medium/unique-window/prompt.md) | `log` | `int` | `"" → 0` | Immutable | Clear |
| [28 covering-window](../katas/hard/covering-window/prompt.md) | `label, need` | `str` | `"abc", "" → ''` | Immutable | Clear |
| [29 plain-search](../katas/easy/plain-search/prompt.md) | `values, target` | `int` | `[], 1 → -1` | Read only | Clear |
| [30 rotated-search](../katas/medium/rotated-search/prompt.md) | `versions, target` | `int` | `[1], 1 → 0` | Read only | Clear |
| [31 ferry-load](../katas/medium/ferry-load/prompt.md) | `weights, days` | `int` | `[1, 2, 3, 4, 5], 3 → 6` | Read only | Clear |
| [32 min-stack](../katas/medium/min-stack/prompt.md) | `MinStack` | `push, pop, top, minimum` | `Empty and refill → minimum resets` | Update instance | Clear |
| [33 warmer-span](../katas/medium/warmer-span/prompt.md) | `temps` | `list[int]` | `[] → []` | Read only | Clear |
| [34 bar-span](../katas/hard/bar-span/prompt.md) | `heights` | `int` | `[] → 0` | Read only | Clear |
| [35 window-peaks](../katas/hard/window-peaks/prompt.md) | `values, k` | `list[int]` | `[4], 1 → [4]` | Read only | Clear |
| [36 reverse-relay](../katas/easy/reverse-relay/prompt.md) | `head` | `Relay or None` | `Empty head → empty head` | Relink original nodes | Clear |
| [37 doubly-list](../katas/medium/doubly-list/prompt.md) | `DoublyList` | `append, prepend, delete, to_list, to_reversed` | `Remove sole node, prepend 5 → [5] both ways` | Update instance | Clear |
| [38 relay-cycle](../katas/easy/relay-cycle/prompt.md) | `head` | `bool` | `Equal values in separate unlinked nodes → false` | Read only | Clear |
| [39 merge-relays](../katas/easy/merge-relays/prompt.md) | `left, right` | `Relay or None` | `Two sorted lists with equal values → retain both nodes` | Relink original nodes | Clear |
| [40 recent-cache](../katas/medium/recent-cache/prompt.md) | `RecentCache` | `get, put` | `Capacity zero → construction raises` | Update instance | Clear |
| [41 plain-tree](../katas/easy/plain-tree/prompt.md) | `PlainTree` | `left, right, inorder, height` | `Occupied left side → insertion raises and child remains` | Update instance | Clear |
| [42 leaf-totals](../katas/easy/leaf-totals/prompt.md) | `root` | `list[int]` | `Two leaves with same total → retain both totals` | Read only | Clear |
| [43 row-bands](../katas/easy/row-bands/prompt.md) | `root` | `list[list[int]]` | `Root only → one row with one value` | Read only | Clear |
| [44 search-tree](../katas/medium/search-tree/prompt.md) | `SearchTree` | `insert, contains, delete, size, inorder` | `Delete deepest key in increasing chain → all smaller keys in order` | Update instance | Clear |
| [45 even-tree](../katas/hard/even-tree/prompt.md) | `EvenTree` | `insert, contains, inorder, height` | `Empty tree → height 0` | Update instance | Clear |
| [46 closest-value](../katas/easy/closest-value/prompt.md) | `root, target` | `int or None` | `Equidistant values → smaller wins` | Read only | Clear |
| [47 ordered-tree](../katas/medium/ordered-tree/prompt.md) | `root` | `bool` | `Duplicate key → false` | Read only | Clear |
| [48 common-lead](../katas/medium/common-lead/prompt.md) | `root, a, b` | `str or None` | `Siblings d and e → common lead b` | Read only | Clear |
| [49 bent-path](../katas/hard/bent-path/prompt.md) | `root` | `int or None` | `1 with children 5 and -4 → 6` | Read only | Clear |
| [50 flat-tree](../katas/medium/flat-tree/prompt.md) | `root or text` | `String or tree` | `Decode empty string → empty tree` | Read tree or build fresh | Clear |
| [51 prefix-tree](../katas/medium/prefix-tree/prompt.md) | `PrefixTree` | `insert, contains, starts_with` | `Fresh tree → empty prefix true and empty word false` | Update instance | Clear |
| [52 grid-distance](../katas/medium/grid-distance/prompt.md) | `plan` | `int or None` | `["SE"] → 1` | Read only | Clear |
| [53 mold-spread](../katas/medium/mold-spread/prompt.md) | `grid` | `int` | `[] → 0` | Read only | Clear |
| [54 open-wings](../katas/medium/open-wings/prompt.md) | `plan` | `int` | `[] → 0` | Read only | Clear |
| [55 quarter-turn](../katas/medium/quarter-turn/prompt.md) | `grid` | `list[list[int]]` | `[] → []` | Read only | Clear |
| [56 rollout-order](../katas/medium/rollout-order/prompt.md) | `features, deps` | `list[str] or None` | `[], [] → []` | Read only | Clear |
| [57 strong-circles](../katas/hard/strong-circles/prompt.md) | `towns, roads` | `list[list[int]]` | `1, [] → [[0]]` | Read only | Clear |
| [58 union-find](../katas/medium/union-find/prompt.md) | `UnionFind` | `find, union, connected, count` | `Self-union → group count unchanged` | Update instance | Clear |
| [59 extra-road](../katas/medium/extra-road/prompt.md) | `towns, roads` | `list[int]` | `4, [[0, 1], [1, 2], [2, 0], [2, 3]] → [2, 0]` | Read only | Required method |
| [60 lightest-span](../katas/medium/lightest-span/prompt.md) | `towns, roads` | `int or None` | `1, [] → 0` | Read only | Clear |
| [61 heap-sort](../katas/medium/heap-sort/prompt.md) | `values` | `list[int]` | `[] → []` | Read only | Required method |
| [62 kth-largest](../katas/medium/kth-largest/prompt.md) | `values, k` | `int` | `[4], 1 → 4` | Read only | Clear |
| [63 frequent-alerts](../katas/medium/frequent-alerts/prompt.md) | `alerts, k` | `list[str]` | `[], 3 → []` | Read only | Clear |
| [64 running-median](../katas/hard/running-median/prompt.md) | `RunningMedian` | `add, median` | `Empty stream → median raises` | Update instance | Clear |
| [65 min-rooms](../katas/medium/min-rooms/prompt.md) | `meetings` | `int` | `[] → 0` | Read only | Revised wording |
| [66 short-codes](../katas/medium/short-codes/prompt.md) | `symbols` | `int` | `[["a", 4]] → 0` | Read only | Clear |
| [67 quick-sort](../katas/medium/quick-sort/prompt.md) | `values` | `list[int]` | `[] → []` | Read only | Required method |
| [68 counting-sort](../katas/medium/counting-sort/prompt.md) | `values` | `list[int]` | `[] → []` | Read only | Required method |
| [69 radix-sort](../katas/medium/radix-sort/prompt.md) | `values` | `list[int]` | `[] → []` | Read only | Required method |
| [70 bucket-sort](../katas/medium/bucket-sort/prompt.md) | `values` | `list[int]` | `[] → []` | Read only | Required method |
| [71 needle-scan](../katas/medium/needle-scan/prompt.md) | `haystack, needle` | `int` | `"", "" → 0` | Immutable | Clear |
| [72 power-set](../katas/medium/power-set/prompt.md) | `values` | `list[list[int]]` | `[] → [[]]` | Read only | Clear |
| [73 nest-pairs](../katas/medium/nest-pairs/prompt.md) | `pairs` | `list[str]` | `0 → ['']` | Immutable | Clear |
| [74 orderings](../katas/medium/orderings/prompt.md) | `values` | `list[list[int]]` | `[] → [[]]` | Read only | Clear |
| [75 letter-path](../katas/medium/letter-path/prompt.md) | `board, word` | `bool` | `[], "" → True` | Read only | Clear |
| [76 quiet-sum](../katas/medium/quiet-sum/prompt.md) | `values` | `int` | `[] → 0` | Read only | Clear |
| [77 rising-run](../katas/medium/rising-run/prompt.md) | `values` | `int` | `[] → 0` | Read only | Clear |
| [78 fewest-coins](../katas/medium/fewest-coins/prompt.md) | `amount, coins` | `int or None` | `0, [] → 0` | Read only | Clear |
| [79 even-pack](../katas/medium/even-pack/prompt.md) | `weights` | `bool` | `[] → True` | Read only | Clear |
| [80 common-thread](../katas/medium/common-thread/prompt.md) | `left, right` | `int` | `"axb", "ayb" → 2` | Immutable | Clear |
| [81 edit-span](../katas/medium/edit-span/prompt.md) | `left, right` | `int` | `"a", "" → 1` | Immutable | Clear |
| [82 maybe-set](../katas/medium/maybe-set/prompt.md) | `MaybeSet` | `add, might_contain` | `Zero slots → construction raises` | Update instance | Clear |
| [83 cheapest-route](../katas/medium/cheapest-route/prompt.md) | `towns, roads, start, end` | `int or None` | `2, [[0, 1, 3]], 1, 0 → None` | Read only | Clear |
| [84 refund-route](../katas/hard/refund-route/prompt.md) | `towns, roads, start, end` | `int or None` | `1, [], 0, 0 → 0` | Read only | Clear |
| [85 guided-route](../katas/hard/guided-route/prompt.md) | `plan` | `int or None` | `["SE"] → 1` | Read only | Required method |
| [86 pipe-flow](../katas/hard/pipe-flow/prompt.md) | `towns, pipes, source, sink` | `int` | `3, [], 1, 1 → 0` | Read only | Clear |
| [90 sorted-pair](../katas/easy/sorted-pair/prompt.md) | `values, target` | `list[int] or None` | `[], 0 → None` | Read only | Revised wording + new question |
| [91 four-sum](../katas/medium/four-sum/prompt.md) | `values, target` | `list[list[int]]` | `[], 0 → []` | Read only | Revised wording + new question |
| [92 lower-bound](../katas/easy/lower-bound/prompt.md) | `values, target` | `int` | `[], 1 → 0` | Read only | New question |
| [93 rotated-min](../katas/medium/rotated-min/prompt.md) | `values` | `int` | `[1] → 1` | Read only | New question |
| [94 split-load](../katas/medium/split-load/prompt.md) | `weights, parts` | `int` | `[1, 2, 3, 4], 4 → 4` | Read only | Revised wording + new question |
| [95 ring-greater](../katas/medium/ring-greater/prompt.md) | `values` | `list[int or None]` | `[] → []` | Read only | Clear |
| [96 short-cover](../katas/hard/short-cover/prompt.md) | `values, target` | `int` | `[1, 1, 1], 4 → 0` | Read only | Revised wording + new question |
| [97 block-reverse](../katas/medium/block-reverse/prompt.md) | `values, k` | `list[int]` | `[1, 2, 3], 5 → [1, 2, 3]` | Read only | New question |
| [98 merge-lanes](../katas/hard/merge-lanes/prompt.md) | `lanes` | `list[int]` | `[] → []` | Read only | Revised wording + new question |
| [99 stale-cache](../katas/very-hard/stale-cache/prompt.md) | `StaleCache` | `get, put` | `Equal frequency → evict least recently used key` | Update instance | New question |
| [100 tree-width](../katas/medium/tree-width/prompt.md) | `root` | `int` | `null → 0` | Read only | New question |
| [101 zigzag-rows](../katas/medium/zigzag-rows/prompt.md) | `root` | `list[list[int]]` | `null → []` | Read only | New question |
| [102 drop-key](../katas/hard/drop-key/prompt.md) | `root, key` | `list or None` | `[1, null, null], 9 → [1, None, None]` | Read only | New question |
| [103 shape-rebuild](../katas/hard/shape-rebuild/prompt.md) | `preorder, inorder` | `list or None` | `[], [] → None` | Read only | New question |
| [104 wild-prefix](../katas/medium/wild-prefix/prompt.md) | `WildPrefix` | `insert, search` | `Pattern with two dots, only three-letter words → false` | Update instance | New question |
| [105 toll-maze](../katas/medium/toll-maze/prompt.md) | `grid` | `int` | `[[1]] → 1` | Read only | New question |
| [106 gate-times](../katas/medium/gate-times/prompt.md) | `grid` | `list[list[int]]` | `[[-2]] → [[-2]]` | Read only | Revised wording + new question |
| [107 sealed-region](../katas/medium/sealed-region/prompt.md) | `grid` | `list[list[str]]` | `[["O"]] → [['O']]` | Read only | New question |
| [108 spiral-read](../katas/medium/spiral-read/prompt.md) | `grid` | `list[int]` | `[] → []` | Read only | Revised wording + new question |
| [109 alien-order](../katas/very-hard/alien-order/prompt.md) | `words` | `str` | `["z", "x"] → 'zx'` | Read only | Revised wording + new question |
| [110 bridge-roads](../katas/very-hard/bridge-roads/prompt.md) | `towns, roads` | `list[list[int]]` | `2, [[0, 1], [0, 1]] → []` | Read only | New question |
| [111 friend-groups](../katas/medium/friend-groups/prompt.md) | `people, bonds` | `int` | `4, [] → 4` | Read only | Revised wording + new question |
| [112 wire-span](../katas/hard/wire-span/prompt.md) | `points` | `int` | `[[0, 0]] → 0` | Read only | Revised wording + new question |
| [113 order-pick](../katas/medium/order-pick/prompt.md) | `values, k` | `int` | `[1], 1 → 1` | Read only | Revised wording + new question |
| [114 band-median](../katas/very-hard/band-median/prompt.md) | `values, k` | `list[int]` | `[1], 1 → [1]` | Read only | New question |
| [115 roll-hash](../katas/medium/roll-hash/prompt.md) | `haystack, needle` | `list[int]` | `"abc", "" → []` | Immutable | Revised wording + new question |
| [116 same-span](../katas/medium/same-span/prompt.md) | `text` | `list[int]` | `"" → []` | Immutable | New question |
| [117 choice-set](../katas/medium/choice-set/prompt.md) | `values` | `list[list[int]]` | `[] → [[]]` | Read only | New question |
| [118 digit-words](../katas/medium/digit-words/prompt.md) | `digits` | `list[str]` | `"" → []` | Immutable | New question |
| [119 mixed-orders](../katas/medium/mixed-orders/prompt.md) | `values` | `list[list[int]]` | `[] → [[]]` | Read only | New question |
| [120 board-words](../katas/very-hard/board-words/prompt.md) | `board, words` | `list[str]` | `Repeated hits → one copy of each matched word` | Read only | New question |
| [121 ring-stretch](../katas/medium/ring-stretch/prompt.md) | `values` | `int` | `[1] → 1` | Read only | New question |
| [122 long-rise](../katas/hard/long-rise/prompt.md) | `values` | `int` | `[] → 0` | Read only | Revised wording + new question |
| [123 coin-ways](../katas/medium/coin-ways/prompt.md) | `coins, amount` | `int` | `[2], 3 → 0` | Read only | Revised wording + new question |
| [124 sign-ways](../katas/medium/sign-ways/prompt.md) | `values, target` | `int` | `[1], 2 → 0` | Read only | Revised wording + new question |
| [125 shared-span](../katas/medium/shared-span/prompt.md) | `left, right` | `int` | `"", "a" → 0` | Immutable | New question |
| [126 one-edit](../katas/easy/one-edit/prompt.md) | `left, right` | `bool` | `"", "" → True` | Immutable | New question |
| [127 stop-budget](../katas/very-hard/stop-budget/prompt.md) | `cities, flights, start, end, stops` | `int or None` | `No direct flight and zero stops → no route` | Read only | New question |
| [128 all-pairs](../katas/hard/all-pairs/prompt.md) | `grid` | `list[list[int or None]]` | `Unreachable pair → null entry` | Read only | New question |
| [129 team-match](../katas/very-hard/team-match/prompt.md) | `left, right, edges` | `int` | `1, 1, [] → 0` | Read only | New question |
| [130 link-copy](../katas/hard/link-copy/prompt.md) | `nodes` | `list[list[int or None]]` | `[] → []` | Read only | New question |
| [131 rank-key](../katas/medium/rank-key/prompt.md) | `tree, k` | `int` | `[3, [1, null, [2, null, null]], [4, null, null]], 1 → 1` | Read only | New question |
| [132 side-view](../katas/medium/side-view/prompt.md) | `tree` | `list[int]` | `null → []` | Read only | New question |
| [133 jump-reach](../katas/medium/jump-reach/prompt.md) | `jumps` | `bool` | `[0] → True` | Read only | New question |
| [134 fewest-jumps](../katas/medium/fewest-jumps/prompt.md) | `jumps` | `int` | `[0] → 0` | Read only | New question |
| [135 one-trade](../katas/easy/one-trade/prompt.md) | `prices` | `int` | `[] → 0` | Read only | Clear |
| [136 house-circle](../katas/medium/house-circle/prompt.md) | `values` | `int` | `[] → 0` | Read only | Revised wording + new question |
| [137 cool-down](../katas/medium/cool-down/prompt.md) | `prices` | `int` | `[1] → 0` | Read only | New question |
| [138 digit-ways](../katas/medium/digit-ways/prompt.md) | `digits` | `int` | `"" → 1` | Immutable | Clear |
| [139 word-break](../katas/medium/word-break/prompt.md) | `text, words` | `bool` | `"", ["a"] → True` | Read only | New question |
| [140 square-sums](../katas/medium/square-sums/prompt.md) | `n` | `int` | `0 → 0` | Immutable | New question |
| [141 long-palindrome](../katas/medium/long-palindrome/prompt.md) | `text` | `str` | `"" → ''` | Immutable | Revised wording + new question |
| [142 palindrome-count](../katas/medium/palindrome-count/prompt.md) | `text` | `int` | `"" → 0` | Immutable | Clear |
| [143 palindrome-cuts](../katas/very-hard/palindrome-cuts/prompt.md) | `text` | `int` | `"a" → 0` | Immutable | New question |
| [144 weave-text](../katas/very-hard/weave-text/prompt.md) | `left, right, text` | `bool` | `"", "", "" → True` | Immutable | New question |
| [145 counted-thread](../katas/very-hard/counted-thread/prompt.md) | `text, word` | `int` | `"", "a" → 0` | Immutable | Revised wording + new question |
| [146 pattern-match](../katas/very-hard/pattern-match/prompt.md) | `text, pattern` | `bool` | `"aa", "a" → False` | Immutable | Clear |
| [147 star-match](../katas/very-hard/star-match/prompt.md) | `text, pattern` | `bool` | `"", "*" → True` | Immutable | New question |
| [148 balloon-burst](../katas/very-hard/balloon-burst/prompt.md) | `nums` | `int` | `[] → 0` | Read only | New question |
| [149 chain-cost](../katas/very-hard/chain-cost/prompt.md) | `dims` | `int` | `[10, 20] → 0` | Read only | New question |
| [150 egg-trials](../katas/very-hard/egg-trials/prompt.md) | `eggs, floors` | `int` | `1, 2 → 2` | Immutable | New question |
| [151 dungeon-path](../katas/very-hard/dungeon-path/prompt.md) | `grid` | `int` | `[[0]] → 1` | Read only | New question |
| [152 biggest-square](../katas/medium/biggest-square/prompt.md) | `grid` | `int` | `[["0"]] → 0` | Read only | New question |
| [153 filled-rectangle](../katas/very-hard/filled-rectangle/prompt.md) | `grid` | `int` | `[["0"]] → 0` | Read only | Revised wording + new question |
| [154 path-count](../katas/easy/path-count/prompt.md) | `rows, cols` | `int` | `3, 2 → 3` | Immutable | New question |
| [155 blocked-paths](../katas/medium/blocked-paths/prompt.md) | `grid` | `int` | `[[1]] → 0` | Read only | New question |
| [156 cheap-path](../katas/medium/cheap-path/prompt.md) | `grid` | `int` | `[[2]] → 2` | Read only | New question |
| [157 cherry-run](../katas/very-hard/cherry-run/prompt.md) | `grid` | `int` | `[[1]] → 1` | Read only | New question |
| [158 queen-board](../katas/hard/queen-board/prompt.md) | `n` | `int` | `4 → 2` | Immutable | New question |
| [159 grid-fill](../katas/very-hard/grid-fill/prompt.md) | `board` | `list[list[int]]` | `Solved board → same digits in new grid` | Read only | New question |
| [160 sum-picks](../katas/medium/sum-picks/prompt.md) | `coins, target` | `list[list[int]]` | `[2], 1 → []` | Read only | New question |
| [161 word-ladder](../katas/very-hard/word-ladder/prompt.md) | `begin, end, words` | `int` | `"a", "c", ["c"] → 2` | Read only | New question |
| [162 two-oceans](../katas/medium/two-oceans/prompt.md) | `heights` | `list[list[int]]` | `[[1]] → [[0, 0]]` | Read only | New question |
| [163 ticket-loop](../katas/very-hard/ticket-loop/prompt.md) | `tickets` | `list[str]` | `Competing complete itineraries → lexicographically first` | Read only | New question |
| [164 desk-calc](../katas/medium/desk-calc/prompt.md) | `expr` | `int` | `"3+2*2" → 7` | Immutable | New question |
| [165 nested-calc](../katas/hard/nested-calc/prompt.md) | `expr` | `int` | `"0" → 0` | Immutable | New question |
| [166 drop-digits](../katas/medium/drop-digits/prompt.md) | `digits, k` | `str` | `"10", 2 → '0'` | Immutable | New question |
| [167 rock-crash](../katas/medium/rock-crash/prompt.md) | `rocks` | `list[int]` | `[8, -8] → []` | Read only | New question |
| [168 fit-block](../katas/hard/fit-block/prompt.md) | `envelopes` | `int` | `[[1, 1], [1, 1]] → 1` | Read only | New question |
| [169 keep-apart](../katas/medium/keep-apart/prompt.md) | `text` | `list[int]` | `"a" → [1]` | Immutable | Revised wording + new question |
| [170 fleet-time](../katas/medium/fleet-time/prompt.md) | `target, position, speed` | `int` | `10, [3], [3] → 1` | Read only | New question |
| [171 straight-hand](../katas/medium/straight-hand/prompt.md) | `hand, width` | `bool` | `[1], 1 → True` | Read only | New question |
| [172 fair-shares](../katas/medium/fair-shares/prompt.md) | `ratings` | `int` | `[] → 0` | Read only | New question |
| [173 gas-loop](../katas/medium/gas-loop/prompt.md) | `gas, cost` | `int` | `[5], [4] → 0` | Read only | New question |
| [174 majority-mark](../katas/easy/majority-mark/prompt.md) | `values` | `int` | `[3, 2, 3] → 3` | Read only | New question |
| [175 next-order](../katas/medium/next-order/prompt.md) | `values` | `list[int]` | `[1, 2, 3] → [1, 3, 2]` | Read only | Revised wording + new question |
| [176 missing-positive](../katas/hard/missing-positive/prompt.md) | `values` | `int` | `[] → 1` | Read only | New question |
| [177 zero-rows](../katas/medium/zero-rows/prompt.md) | `grid` | `list[list[int]]` | `[[0, 1]] → [[0, 0]]` | Read only | Revised wording + new question |
| [178 life-step](../katas/medium/life-step/prompt.md) | `board` | `list[list[int]]` | `Isolated live cell → dead next step` | Read only | Clear |
| [179 consecutive-run](../katas/medium/consecutive-run/prompt.md) | `values` | `int` | `[] → 0` | Read only | New question |
| [180 band-sum](../katas/medium/band-sum/prompt.md) | `values, target` | `int` | `[], 0 → 0` | Read only | New question |
| [181 product-run](../katas/medium/product-run/prompt.md) | `values` | `int` | `[-2] → -2` | Read only | New question |
| [182 fee-stretch](../katas/medium/fee-stretch/prompt.md) | `prices, fee` | `int` | `[1, 3], 3 → 0` | Read only | Clear |
| [183 two-deals](../katas/very-hard/two-deals/prompt.md) | `prices` | `int` | `[1, 2, 3, 4, 5] → 4` | Read only | New question |
| [184 shared-slots](../katas/medium/shared-slots/prompt.md) | `left, right` | `list[list[int]]` | `[[1, 3], [5, 9]], [[2, 6], [8, 10]] → [[2, 3], [5, 6], [8, 9]]` | Read only | New question |
| [185 calendar-book](../katas/medium/calendar-book/prompt.md) | `slots` | `list[bool]` | `[[1, 2], [3, 4]] → [True, True]` | Read only | New question |
| [186 skyline](../katas/very-hard/skyline/prompt.md) | `buildings` | `list[list[int]]` | `Adjacent equal heights → no step at shared edge` | Read only | New question |
| [187 twin-median](../katas/very-hard/twin-median/prompt.md) | `left, right` | `int or float` | `[], [1] → 1` | Read only | New question |
| [188 bit-counts](../katas/easy/bit-counts/prompt.md) | `n` | `list[int]` | `2 → [0, 1, 1]` | Immutable | New question |
| [189 range-sums](../katas/hard/range-sums/prompt.md) | `values, ops` | `list[int]` | `[1, 3, 5], [["sum", 0, 2], ["set", 1, 2], ["sum", 0, 2]] → [9, 8]` | Read only | New question |
| [190 reverse-pairs](../katas/hard/reverse-pairs/prompt.md) | `values` | `int` | `[] → 0` | Read only | Revised wording + new question |
| [191 hull-points](../katas/very-hard/hull-points/prompt.md) | `points` | `list[list[int]]` | `[[0, 0], [1, 1], [2, 2]] → [[0, 0], [2, 2]]` | Read only | New question |
| [192 expression-ways](../katas/hard/expression-ways/prompt.md) | `expr` | `list[int]` | `"2-1-1" → [0, 2]` | Immutable | Revised wording |
| [193 max-chunks](../katas/medium/max-chunks/prompt.md) | `values` | `int` | `[1, 0, 2, 3, 4] → 4` | Read only | Revised wording + new question |
| [194 wiggle-sort](../katas/medium/wiggle-sort/prompt.md) | `values` | `list[int]` | `[1] → [1]` | Read only | Revised wording + new question |
| [195 largest-number](../katas/medium/largest-number/prompt.md) | `values` | `str` | `[0, 0] → '0'` | Read only | New question |
| [196 queue-rebuild](../katas/medium/queue-rebuild/prompt.md) | `people` | `list[list[int]]` | `First person in valid line → zero qualifying predecessors` | Read only | New question |
| [197 min-arrows](../katas/medium/min-arrows/prompt.md) | `balloons` | `int` | `[] → 0` | Read only | New question |
| [198 meeting-free](../katas/easy/meeting-free/prompt.md) | `intervals` | `bool` | `[] → True` | Read only | New question |
| [199 task-gaps](../katas/medium/task-gaps/prompt.md) | `tasks, gap` | `int` | `[], 2 → 0` | Read only | New question |
| [200 text-justify](../katas/hard/text-justify/prompt.md) | `words, width` | `list[str]` | `Single-word line → right padding` | Read only | Clear |
