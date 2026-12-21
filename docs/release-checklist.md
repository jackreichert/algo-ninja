# Local release candidate · BD-014

The verified code revision is `de6e7b3` on `feature/browser-kata-proofs`. The baseline contains 86 coding katas and 20 system design cases. Notifications and Rate limiter support interactive design. The concurrent state-machine work was reviewed separately and excluded from the baseline. No publication, push or hosted workflow run was performed.

## Reproduce the preview

Follow [the browser setup](../web/README.md). Keep the host and port stable to retain access to saved practice. Run native and parity checks on a disposable checkout with stub sheets and no learner state. Never use a live practice directory as the test fixture.

The clean install from the web lockfile and the local preview produced identical artifacts. The build contains 247 files totaling 3,116,563 bytes. Its tree digest is `a4658d6026b52be5e50cd69a84ea643d23a3c6c9bffc0ab1e37fda3221795fcc`. To reproduce it, sort relative file paths, write each lowercase SHA-256 hex digest followed by two spaces, the relative path and a newline, then SHA-256 that UTF-8 text.

The entry bundle is about 738 kB before compression. Vite warns about the chunk size. The studio canvas loads separately. The pinned Python runtime totals 12,283,621 bytes and is served separately from the local npm install. A hosted build uses the pinned CDN. These are file sizes, not measured network transfers.

## Local evidence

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

## Recovery and release boundaries

Export coding practice and studio drawings separately before replacing an existing local build. Keep a copy of the working site artifact. If the candidate fails, serve the saved build on the same origin and test imports in a separate profile before restoring any user data. Preserve the original files if a version is refused. The studio uses IndexedDB and the coding record uses `algo-dojo:v1`. CLI progress remains in its own checkout.

The manual Pages workflow builds and uploads an artifact only. Hosted runtime policy, GitHub Actions, deployment and a hosted rollback rehearsal remain unverified. The public course includes on-demand guides and answer data. It must not contain private fixtures or learner work.
