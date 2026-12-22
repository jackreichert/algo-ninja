# Startup and cache checks · REL-003

Use a clean worktree and run these commands from the repository root with port 4233 available.

```sh
npm --prefix web ci
(cd web && npx playwright install chromium)
npm --prefix web run build
npm --prefix web run test:startup
```

To test the Pages prefix, build with `npm --prefix web run build -- --base=/algo-ninja/` and repeat the last check. The script reads the path from the built HTML. It launches a temporary loopback server and a fresh Chromium profile. It uses synthetic passing fixtures only.

## What the check measures

The network profile uses Chromium emulation at 10 Mbit/s down, 2 Mbit/s up and 80 ms latency, with no CPU throttling. The server counts gzip response body bytes, excluding headers and TLS. Hashed static files have a long cache lifetime. HTML, drawings in the page header and runner frames are served uncached. The local Python loader also requests fresh bytes every time. This gives a repeatable worst case for Python downloads. Hosted practice uses pinned jsDelivr files under normal browser cache policy. Actual CDN hits, host response headers and device speed will vary.

1. Load the previous entry in a new profile, time navigation through an editable sheet, and check the first JavaScript and Python runs of Phrase Palindrome. Each must pass ten tests. Startup and execution times come from the runner. Byte totals for a run include any follow-up guide download.
2. Leave the document and navigate back via a fresh navigation with the same HTTP cache. Reset only synthetic practice state between visits so each starts unsolved.
3. Simulate an editor-only release. The previous HTML referenced a differently named entry with a marker appended. The new HTML references the real production entry. Confirm the old marker disappears, the new entry downloads, the course is reused and both runners still work. This models a release after HTML refresh. An already-open tab holding obsolete lazy URLs is outside this test.

## Regression budgets

| Phase | Maximum gzip bytes | Maximum time |
|---|---:|---:|
| Cold editor | 550,000 | 4 s |
| Warm editor | 50,000 | 4 s |
| Changed entry, same course | 300,000 | 4 s |
| JS run | 16,000 | 4 s startup + 1 s execution |
| Python run | 7,000,000 | 18 s startup + 1 s execution |

These are regression thresholds for this profile. The cold budget allows about 17% growth from the current sample. The update budget catches accidental rebundling of the course. The Python allowance leaves room for slow startup while staying below the 30 s runtime deadline. Inspect the printed rows before adjusting a threshold. Recheck timing outliers on an idle machine.

No Python runtime requests are expected before the first Python run. Only on-demand formatting should request Prettier or Ruff. Studio canvas code, lesson and walkthrough bodies stay off the practice startup path. Each Python run must request all five pinned assets locally.

## Evidence

Single local samples on Apple Silicon macOS, Node 26.13.1 and Chromium 161.0.8219.4. Baseline revision `2b50bbe`, then the REL-003 chunk split with the same course and local prefix. The previous build failed the 300,000-byte update budget. Moving generated course data to a separate hashed, preloaded chunk cut the simulated editor update by 212,818 bytes (46%). Cold payload stayed essentially unchanged. A course change still invalidates that chunk. Vite still warns about large chunks.

| Visit | Baseline editor bytes | Revised editor bytes | Editor ready | JS startup / run | Python startup / run |
|---|---:|---:|---:|---:|---:|
| Cold | 470,402 | 470,377 | 607 ms | 94 / 2 ms | 5,345 / 9 ms |
| Warm | 1,733 | 1,763 | 115 ms | 92 / 2 ms | 5,365 / 8 ms |
| Updated | 463,235 | 250,417 | 407 ms | 94 / 2 ms | 5,313 / 10 ms |

Each visit transferred a further 1,557 bytes for JS and 5,515,384 bytes for Python. The generated course chunk is 1,301,277 bytes before compression (about 213 KB gzip). The full pinned Python asset set is 12,283,621 bytes before compression.
