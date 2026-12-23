# Integration and accessibility checks · REL-002

Tested local revision `39bbaa4` with the preview-origin assertion and zoom probe in this change. The catalog contained 200 katas and 20 interactive design exercises. The local profile includes System Design. Pages uses the production profile and hides it. CLI drills remain available. Browser Drills have been retired.

## Repeat the checks

Start from a disposable checkout without learner state. Follow [browser setup](../web/README.md) and use a fresh browser profile. From the repository root, run the following commands.

```sh
uv sync --frozen
npm --prefix web ci
uv run --frozen python -m dojo --help
uv run --frozen python -m dojo list
npm --prefix web run build
uv run --frozen python -m pytest tests web/tests/parity/test_coverage.py
node --test tests/compare.test.js web/studio-core/tests/*.test.mjs
node web/scripts/system-designs/validate.mjs
python3 web/scripts/coverage.py --artifact web/dist
npm --prefix web run test:unit
(cd web && npx playwright install chromium firefox webkit)
npm --prefix web run test:e2e
```

For the zoom probe, run `npm --prefix web run preview -- --port 4272 --strictPort`. In another terminal run `node web/scripts/zoom.mjs http://127.0.0.1:4272/algo-dojo/`. This requires the full Playwright Chromium install. The probe loads a temporary extension with no declared permissions in an empty browser profile to set tab zoom. It closes the profile and removes the extension afterward.

## Results

| Check | Observed |
|---|---|
| CLI help and list | Both succeeded. List showed 200 rows with separate Python and JavaScript marks. |
| Python tests including browser coverage | 166 passed |
| Node comparison and studio core | 169 passed |
| Web build, studio validation and artifact scan | Passed |
| Vitest | 109 passed |
| Playwright | 375 cases across Chromium, Firefox and WebKit. First run had 368 passes, six port-related failures and one Firefox retry. Focused reruns passed all 18 runner cases and the studio drag case in all three engines. |
| Chromium tab zoom | Confirmed 200% and a change from 1280 to 640 CSS pixels. The page fit horizontally and hit testing reached the editor, Run button, menu, question link, Build design, Components, Add API and Check structure. |

The browser suite used an alternate local port to avoid interfering with other previews. A test assumed the server always ran on port 4194 and rejected legitimate same-origin requests. It now compares request origins with the configured preview origin. The Firefox studio test intermittently released the connection before the operation dialog appeared. The test now checks that the target handle is active before mouse release and that Cancel closes the dialog before the next drag.

## Keyboard and assistive technology

Automated checks in UI-005, SD-010 and the zoom probe exercise the following paths. Repeat them manually on the release candidate with a keyboard and a screen reader. Record the revision, browser, OS, speech software and actual announcements alongside each result.

1. In Practice, move through the language control and section links. On a narrow screen, open Menu, confirm focus lands on Practice, then use Escape to return to Menu.
2. In the editor, confirm the accessible name and Tab instructions are spoken. Toggle focus navigation with Ctrl+M. Tab through Redo, Run example and Run tests. Confirm the run status is announced, switch to Console with arrow keys and Tab to Clear.
3. Open Browse. Confirm the catalog name and search field are announced. Tab through the filters and links. Escape should return to Browse. Choose a kata and confirm focus reaches its heading.
4. In the local studio, open Typeahead and choose Build design. Open Components, add an API and press Escape. Confirm focus returns to Components. Check structure and listen for the review summary. Verify that the answer stays closed.

**Remaining sign-off** — Manual keyboard review, spoken output, physical phone testing and a full contrast audit remain open. The automated zoom probe measures selected controls in Chromium. Repeat with browser zoom in the other supported engines and inspect visual clipping. Recheck when the release revision changes.

For the current release process, see [Pages verification](pages-monitoring.md), [startup measurements](startup.md) and [backup recovery](backup-rollback.md).

---

## Historical local release candidate · BD-014

The verified code revision is `de6e7b3` on `feature/browser-kata-proofs`. The baseline contains 86 coding katas and 20 system design cases. Notifications and Rate limiter support interactive design. The concurrent state-machine work was reviewed separately and excluded from the baseline. No publication, push or hosted workflow run was performed.

### Reproduce the preview

Follow [the browser setup](../web/README.md). Keep the host and port stable to retain access to saved practice. Run native and parity checks on a disposable checkout with stub sheets and no learner state. Never use a live practice directory as the test fixture.

The clean install from the web lockfile and the local preview produced identical artifacts. The build contains 247 files totaling 3,116,563 bytes. Its tree digest is `a4658d6026b52be5e50cd69a84ea643d23a3c6c9bffc0ab1e37fda3221795fcc`. To reproduce it, sort relative file paths, write each lowercase SHA-256 hex digest followed by two spaces, the relative path and a newline, then SHA-256 that UTF-8 text.

The entry bundle is about 738 kB before compression. Vite warns about the chunk size. The studio canvas loads separately. The pinned Python runtime totals 12,283,621 bytes and is served separately from the local npm install. A hosted build uses the pinned CDN. These are file sizes, not measured network transfers.

### Local evidence

| Area | Outcome |
|---|---|
| Native suite without installed web packages | 135 passed with contribution checks assigned to the browser job |
| Native, contribution and coverage tests with browser dependencies | 156 passed |
| Node comparison and studio core suites | 8 and 57 passed |
| Web unit checks | 89 passed |
| Chromium comparison against Node and pytest | 648 JavaScript and 650 Python outcomes matched across passing and blank fixtures |
| Playwright across Chromium, Firefox and WebKit | 237 passed |
| Artifact scan and tracked whitespace checks | Passed |

The native totals overlap. The contribution validator requires the Vite parser and runs after npm installation in the parity workflow. Verify a candidate with `python -m pytest tests web/tests/parity/test_coverage.py`, `node --test tests/compare.test.js`, `node --test web/studio-core/tests/*.test.mjs`, `node web/scripts/system-designs/validate.mjs` and `python web/scripts/coverage.py --artifact web/dist` alongside the [browser verification steps](../web/README.md).

The release journey checks a hint, a separate logging example, an untimed drill, Redo without elapsed minutes, a closed design answer and refusal of a future backup version. A second journey passes kata 01 in both languages, grades a timed Python drill, archives a timed attempt, exports practice and checks the full restored record after reload in a fresh profile. The studio tests cover draft conflicts, storage errors, keyboard editing and backup recovery.

In one local Chromium run the passing JavaScript fixture took 12 ms to start and 2 ms to run. Python took 766 ms and 4 ms. These are diagnostic samples from the local preview, not performance targets.

The visual review covered desktop and phone practice, drills, the reader and a canvas. The active accent on the page has a calculated contrast ratio of 5.97 to 1. Body text on paper measures 14.94 to 1. The browser layout suite covers widths 320, 390, 735, 736 and 1024. Screen-reader output, 200% browser zoom, a physical phone and a full accessibility audit remain open.

### Recovery and release boundaries

Export coding practice and studio drawings separately before replacing an existing local build. Keep a copy of the working site artifact. If the candidate fails, serve the saved build on the same origin and test imports in a separate profile before restoring any user data. Preserve the original files if a version is refused. The studio uses IndexedDB and the coding record uses `algo-dojo:v1`. CLI progress remains in its own checkout.

The manual Pages workflow builds and uploads an artifact only. Hosted runtime policy, GitHub Actions, deployment and a hosted rollback rehearsal remain unverified. The public course includes on-demand guides and answer data. It must not contain private fixtures or learner work.
