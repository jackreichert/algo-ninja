# Notifications studio pilot

Verdict: pass for the automated checks below. No studio defect failed an acceptance check, and no application code was changed.

Revision: `04691f0` on `feature/browser-kata-proofs`. The studio is uncommitted local work. This run did not commit, push, or deploy.

Preview: local Vite preview at `http://127.0.0.1:4194/algo-dojo/`. The base path is `/algo-dojo/`. That is not a publication.

## Browsers

Playwright 1.66.1 ran the same spec in Chromium, Firefox, and WebKit.

| Engine | Viewport | Input | Result |
|---|---|---|---|
| Chromium, Firefox, WebKit | default preview, then 390×844 | automated navigation | Reader isolation passed |
| Chromium, Firefox, WebKit | 390×844, touch-capable automation | keyboard list editing, no drag | Session passed |

## What passed

Reader-only routes did not request the canvas bundle (`studio-canvas` or `assets/Canvas-`) and did not request `/system-designs/answers/`. Those routes were the practice home, drills, a lesson hash, the system-design index, the principles, readme, and review pages, two non-pilot questions, the component library, and the notifications question before Build design. The entry modulepreload list also omitted the canvas bundle. The notifications question was checked again at 390×844 before the canvas opened. Opening Build design did request the canvas bundle.

On the narrow viewport the list editor, not drag, added an API, a queue, and a worker, connected them, set the queue label and a note, and saved a decision field. The label, note, and decision each contained the synthetic marker `sd010-canary-9k3m`. That marker did not appear in request URLs, bodies, headers, websocket URLs, console text, or the page URL. The coding key `algo-dojo:v1` stayed a sentinel.

A worker `fail` edge back to the queue was the cycle. The urgent-failure finding was a gap, and its evidence named the displayed queue label and that fail edge, both on the canvas and in the editing list. Raising the attempt limit marked the check stale (`This check is out of date.`) while the same finding still pointed at those displayed elements. Opening the reference diagram left the learner document unchanged and did not request an answer file. A broken JSON import and a future `schemaVersion` were both rejected with the draft unchanged.

IndexedDB `put` raised `QuotaExceededError`. The design stayed unsaved, the stored document was empty, and Try saving again stayed unsaved. Download draft matched the on-screen document, including the marker. A clean browser context restored that file, saved it, kept it across reload, and the finding again pointed at the displayed label and fail edge.

## Commands

| Command | Exit | Count |
|---|---|---|
| `npm --prefix web run build` | 0 | production preview built |
| `npm --prefix web run test:e2e -- tests/e2e/SD-010.spec.ts` | 0 | 6 passed (2 tests × Chromium, Firefox, WebKit) |
| `uv run --frozen pytest -q tests/test_cli_contract.py tests/test_catalog.py tests/test_layout.py --override-ini=addopts=` | 0 | 45 passed |
| `uv run --frozen pytest -q tests` | 0 | 122 passed |
| `node --test tests/compare.test.js` | 0 | 8 passed |
| `git diff --check` | 0 | no whitespace errors in the tracked diff |

The native commands ran in this checkout. They were not pointed at a learner `.dojo`. The preview server was not left running.

## Not run

- Screen reader. Not run.
- Physical device. Not run. The narrow viewport was Playwright automation, including a touch-capable 390×844 context, not a phone.
- 200% zoom. Not run.
- GitHub Pages deploy. Not run. `/algo-dojo/` was only the local preview base.

No accessibility claim is made beyond the keyboard and evidence checks above. Long labels were not measured at 200% zoom.
