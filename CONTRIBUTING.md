# Contributing

## System design exercises

Each Markdown question and answer pair gets a sketch workspace with local drafts and Mermaid export. Use a lowercase hyphenated folder slug up to 57 characters for sketch mode. Add the full set of required JSON files to enable feedback. The validator rejects partial bundles. The reader build still publishes the Markdown.

The sample bundle is `templates/system-design/sample-relay/`. It is not a course question. Do not copy it into `system-designs/`, and do not add it to the study index. `dojo.catalog.discover()` reads `katas/` only. The reader index is the `system-designs/` folders that contain a question and an answer, in folder-name order.

```text
system-designs/<order>-<name>/
  question.md              opening prompt, clarifying questions, decision round
  answers.md               clarifying answers, then the worked review
  exercise.json            stable id, version, allowed types, requirements
  rubric.json              named checks and the question to ask when one is missed
  stress.json              optional burst model and failure drill
  scenarios.json           optional capacity inputs, units, and one alternative
  reference-design.json    one worked graph, opened only when the learner asks
  fixtures/                CI-only graphs, capacity checks, and expected findings
```

See `03-typeahead/` for a short example or `16-notifications/` for a capacity comparison. Copy the template, then replace the sample with the case you are adding.

### exercise.json

`id` is a stable slug, not the folder number. `exerciseVersion` is a reviewed version. Today that is `1`. `allowedTypes` lists component keys from the registry, each once. `requirements` lists `{ "id", "text" }` for what the case promises. Ids are unique within the file and across exercises.

### rubric.json

`rubricVersion` is `1`. `exerciseId` matches the exercise. Each rule has `id`, `requirement`, `predicate`, `params`, and `onMissing`. `predicate` is a name. `params` is data for that name.

For each bank rule except discussion-only rules, supply a `hints` array of two distinct plain-text prompts (240 characters each at most). First describe a concrete situation that exposes the gap. Then ask the learner to inspect a particular operation or constraint without prescribing a topology. Keep `onMissing` as the visible follow-up. Show one prompt per request. Hints do not affect grading or saved work. The parser still supports earlier rubrics without hints.

Reviewed names are `aggregateLimit`, `anyOf`, `boundedFailureRoute`, `discuss`, `operationPath`, `pathCoverage`, `recordedEvidence`, and `requiresConfig`.

### Checking paths

An `operationPath` rule accepts any one route in `params.routes`. Each route alternates lists of component types and lists of operations. A route must be reachable from a client or scheduler. This example accepts a lookup through either an API or a service.

```json
{"routes": [[["client"], ["**"], ["api", "service"], ["read"], ["search-index", "database"]]]}
```

Use `*` for one operation and `**` for one or more hops. Use explicit operations when read and write semantics matter. Set `minDestinations` to require paths ending at distinct node IDs, for example when checking replication. Keep claims narrow. Use `discuss` for properties the graph cannot prove, such as data freshness or safe retries. Include an alternative with different routing and a failing graph with plausible but disconnected components.

### Stress tests

Use `stress.json` for a hypothetical burst. Supply `exerciseId`, a `resource` label, positive integer `arrivalRate` and `unitRate` in the same units per second, a positive `units` count and a duration in `seconds`. Add an `incident` and a `question` for the failure drill. The simulator assumes even load. It measures unserved work during the window without inferring anything from the learner’s graph.

### Request a predicate

The validator looks the name up in the registry. It parses contributor files as JSON. It does not run a function, an expression, or a shell command from those files.

To add a check, request the name in review and describe the graph evidence it should read. A maintainer adds that predicate and its tests. Until the name is registered, validation fails and names the rubric file and the rule id.

### scenarios.json

This file is optional. When it is present it has `exerciseId`, `baseline`, `units`, `windowsSeconds`, and `alternative`.

Baseline inputs are `recipients`, `windowSeconds`, `providerRequestsPerSecond`, `reservedRequestsPerSecond`, and `requestsPerRecipient`. Units are fixed:

| Key | Unit |
|---|---|
| demandRequests | request |
| demandPerSecond | request/second |
| availablePerSecond | request/second |
| attempts | request |
| shortfall | request |
| minimumSeconds | second |
| planningMinutes | minute |

`alternative` changes at least one of those inputs so a second plan can be compared in the same units.

### reference-design.json

A semantic graph: `exerciseId`, `exerciseVersion`, `nodes`, and `edges`. Node `type` must be an allowed registry type. Edge `operation` must be one that source type produces and the target type accepts. The reference has to meet the rubric. `Gap` and `Needs detail` do not belong on it. Discussion rules may stay `Discuss`.

The opening `question.md` does not include this file, the fixture files, or the clarifying-answer and decision-review sections. Those stay behind the existing answer links.

### fixtures/

Fixtures run in CI and are not published. `outcomes.json` maps `reference` and each graph stem to rule id and one of `Met`, `Gap`, `Needs detail`, or `Discuss`. A wrong expected status fails validation and names `fixtures/outcomes.json` plus the rule id.

Include at least one other valid graph whose routing differs from the reference and whose findings match it. Include at least one graph that really misses a requirement (`Gap` or `Needs detail`) and record that result. A capacity fixture, when you add one, has `inputs` and `expected` figures from the same unit check. Do not put fixture text in the question or the public reader.

### Clarifying boundaries

`question.md` has `## Clarifying questions` and then `## Decision round`. `answers.md` has `## Clarifying answers` ending at the next heading, before the worked review. The opening question does not contain those answer sections.

### Checks

From the repository root:

```sh
node web/scripts/system-designs/validate.mjs
```

Diagnostics name the file and the rule, for example `sample-relay/fixtures/outcomes.json: rule delivery: expected-finding at missing-send.delivery: ...`.

`.github/workflows/studio-pr.yml` runs that command and the public reader build on pull requests. It uses read-only checkout permissions. It does not deploy and it does not need deployment credentials.

## Coding katas

Copy `templates/kata/` to `katas/<difficulty>/<slug>/`. Discovery reads `katas/` only, so the template never becomes a kata. Do not put it under `katas/`, and do not add it to a generated index. The active layout is the difficulty folder plus the slug. Checks do not move or renumber existing katas.

```text
katas/<difficulty>/<slug>/
  meta.json        id, slug, title, pattern, difficulty, minutes, optional order
  prompt.md        contract, examples, constraints
  hints.md         three hints
  walkthrough.md   solution write-up, opened when the learner asks
  lesson.md        idea lecture: what it is, why it matters, how it is used
  stub.py          blank Python starter
  stub.js          blank JavaScript starter
  solution.py      blank worksheet, identical to stub.py
  solution.js      blank worksheet, identical to stub.js
  reference.py     worked Python solution
  reference.js     worked JavaScript solution
  test_kata.py     Python tests
  test_kata.js     JavaScript tests
  sort.gif         optional local animation
```

### Slug

Use a lowercase kebab-case slug that is unique across the catalog. It is the folder name. It cannot contain a slash, a backslash, or `..`. For a new kata, use that same slug as `id`. Do not allocate the next number. Ids `01` through `86` stay on the katas that already have them.

### Metadata

`meta.json` uses the catalog schema: `id`, `slug`, `title`, `pattern`, `difficulty`, and `minutes`. `minutes` is a nonnegative integer. `difficulty` is `easy`, `medium`, or `hard` and must match the folder. `aliases` is optional. Use it only to keep an old slug or key after a rename. Do not recycle an id or an alias.

### Difficulty

Pick `easy`, `medium`, or `hard` by comparing the independent idea and its edge cases with the katas already in that bucket. Say why in the pull request. Reclassification changes `difficulty` and moves that one directory together. It keeps the id.

### Optional order

`order` is an optional nonnegative integer. Leave it out, or choose a value between neighbors. Equal values are allowed, including on two new katas. Ranked katas come first, by `order`, then by id. Unranked katas follow. The CLI study order uses that same sort across difficulties. Adding a kata must not renumber existing ids or orders. Either merge order of two equal-order additions leaves the original ids and the study order unchanged.

### Prompt

`prompt.md` states the contract in both languages, then examples and constraints. The title in `meta.json` appears in the prompt. Include a JavaScript fence and name `solution.js`. Keep the closing `bash` fence so the local test command stays out of the published prompt.

### Hints

`hints.md` has exactly three sections, `## 1`, `## 2`, and `## 3`, with no code fences. Each hint is one nudge. The check names `hints.md` and the `hints` field when a section is missing or a fence is present.

### Walkthrough

Start the file with a `Walkthrough` heading. Keep these sections, in order:

- `## 1. The problem and the gotchas`
- `## 2. The solutions`
- `## 3. The code`
- `## Follow-ups`

### Lesson

`lesson.md` is the idea lecture. The first line is `# Lesson:` plus the title from `meta.json`. The next paragraph is one of these two sentences:

- `This lesson explains the idea. It does not show the moves that pass the tests.`
- `This lesson gives away the answer. It names the move that solves the kata.`

Use the second sentence when the lecture names the move that solves the kata. Keep these sections, in order:

- `## What it is`
- `## Why it matters`
- `## How it is used`
- `## On this kata`
- `## Check`

`## Check` asks one question. The lecture has no Python or JavaScript code fence. The walkthrough still holds the code.

### Sheets and stubs

`stub.py` raises `NotImplementedError`. `stub.js` throws `new Error("Not implemented")`. `solution.py` and `solution.js` are the worksheets. They start as copies of the stubs and stay blank in the pull request. Put the worked code only in `reference.py` and `reference.js`. A worksheet that differs from its stub is reported as `solution.py` or `solution.js` with the field `worksheet`.

### References and tests

Give each published function call its own test in both languages. Use a direct assertion with literal arguments, as in the [Python](templates/kata/test_kata.py) and [JavaScript](templates/kata/test_kata.js) templates. Put mutation checks, setup, and additional edge cases in separate tests. Keep dependent steps together when testing a stateful scenario, such as pushing and popping the same stack.

The browser numbers published calls in prompt order, followed by the remaining named tests in native order. Each test counts once. Run `npm --prefix web run build` to catch missing or ambiguous example mappings.

`test_kata.py` and `test_kata.js` load the kata the way the template does. The browser adapters are the ones the site already uses. Python tests are plain `test_` functions. The supported imports are the loader, `pathlib`, `pytest`, `os`, `random`, and `re`. `pytest.raises` is only for `ValueError` and `KeyError`. JavaScript uses the template's `node:test` loader and `assert.equal`, `notEqual`, `deepEqual`, `throws`, `fail`, or `doesNotMatch`.

A suite with no collected test is `tests: no tests discovered`. A form the adapter rejects is the `adapter` field. Both name the test file.

### Local media

Link a file with a relative markdown link, as the walkthrough links `sort.gif`. The target has to exist in the repository. A missing target is reported on that markdown file with the field `link`. The check does not fetch `https` links. A walkthrough image of `sort.gif` is the animation the site publishes under `media/<slug>/sort.gif`. Other local files stay in the kata folder for the repository link.

### Generated index

Do not add or edit `catalog.json`, `web/src/generated.json`, or `web/.generated/`. The build writes those from discovery. A pull request never needs a hand-edited index.

### Checks

From the repository root, after `npm --prefix web ci` so the JavaScript adapter can parse:

```sh
uv run --frozen python -m dojo.contributions --base-ref origin/main
```

`--base-ref` is a branch name or a commit sha. The command compares ids with that ref's `katas/` tree and checks the working tree. It prints `katas/<difficulty>/<slug>/<file>: <field>: <message>` and does not modify files. An id that already shipped cannot change:

```text
katas/easy/kept/meta.json: id: changed from '01' to '99'
```

`.github/workflows/kata-pr.yml` runs this check, both native reference suites, the existing coverage tests, a local site build, and the private-marker scan of `web/dist`. It uses a read-only checkout, clears the checkout token before those commands, and does not deploy. It does not receive deployment credentials or other secrets, including on a fork pull request. It does not launch the full browser catalog matrix.

### Review

The pull request template asks the reviewer to judge teaching quality, that the Python and JavaScript contracts match, that tests cover the edge cases, and that the difficulty is earned. The author does not edit a generated index.

## Internal skills and idea ladders

Keep the existing broad `pattern` and add focused `skills` to the kata’s own
`meta.json`. Reuse lowercase kebab-case tags. The three optional groups describe
what the learner practices, which structures they manipulate and which techniques
the exercise can teach. For example, Ring queue covers the concept `wraparound`,
the structure `circular-buffer` and the technique `modular-arithmetic`. Reserve
`data-structure` for exercises that implement a structure. Avoid tagging every
incidental input type. A technique is one relevant approach, never a grading rule.

Add the stable ID to one or more paths in `lessons/idea-ladders.json`. Begin with
a small operation and progress toward applications that combine ideas. An ID
can join several paths, once per path. Paths do not change course order or lock
exercises. For example, Warmer span leads into both Bar span and Window peaks.
Keep tags and paths out of the public index and initial prompts.

For internal analysis, pass a set of solved IDs for one language to `options`.
Review steps stay available even after a solve. Forward steps skip solved work.
No attempt data is loaded automatically.

```python
from dojo.catalog import discover
from dojo.ladders import load_ladders, options

katas = discover()
stacks = [k.id for k in katas if k.skills.covers("data-structure", "stack")]
choices = options("33", load_ladders(katas), solved={"09", "14", "32"})
```

Run `uv run --frozen python -m dojo.ladders` to preview the contribution report.
Missing tags or ladder membership are optional follow-ups for new katas.
Malformed tags, unknown IDs and repeated steps fail the check. Run
`uv run --frozen pytest -q tests/test_ladders.py` for regression coverage.

### Internal design paths

Add each interactive exercise to at least one concept in `lessons/design-ladders.json`.
Use the stable `id` from `exercise.json`. A case can belong to several paths, once per path.
Order the steps by the idea being practiced. For example, fan-out moves from a feed to
chat, live audiences and delivery under a reserved capacity budget.

Use `options("slack", load_design_ladders(), solved={"twitch"})` from `dojo.ladders`
to inspect review steps and next unfinished designs. Supply only completed design IDs.
The helper reads no practice history and does not unlock or reorder any exercises.
Run `uv run --frozen pytest tests/test_design_ladders.py tests/test_ladders.py`.
