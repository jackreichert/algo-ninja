# Pages verification

The Pages build stamps the full commit SHA into the entry HTML before the artifact scan. The local Chromium check tests that exact build before upload. After deployment the read-only verify-live job uses the HTTPS URL returned by Pages. It checks the revision in the response and again after a browser reload, then tests the editor and both runners with disposable fixtures. Studio availability follows the deployment profile. A hidden studio should redirect to Practice. Exercise editing and review on an enabled local build.

Only a missing or stale HTML revision or HTTP 404 is retried, up to five probes ten seconds apart. A redirect, network error or failed browser check stops the job. Look at the job summary for the target URL, expected SHA, stage timings and failure. Check the log for missing assets, including Python runtime downloads. The workflow never reads learner sessions or performs automatic recovery.

## Repeat a check

Use the same revision of the repository as the deployment. From the root, substitute the exact deployment URL including any prefix and trailing slash. The command needs the full expected SHA.

```sh
npm --prefix web ci
(cd web && npx playwright install chromium)
DOJO_PROFILE=production node web/scripts/pages-smoke.mjs https://algo.ninja/ "$(git rev-parse HEAD)"
node --test web/scripts/pages-monitor.test.mjs
```

For an unstamped local build, omit the SHA and use the local preview URL. Older live releases lack the revision marker, so a versioned check against those releases will fail.

## Recovery

A failed preflight prevents publication. A failed live check leaves the published site in place. For a propagation delay, repeat the check without redeploying. For a regression, open the previous successful main workflow linked in the job summary or find it in Actions under Pages. Confirm the deployment URL, SHA and successful live check there. For runs before monitoring began, check the site history manually. Compare that revision with the failing one, prepare a revert or fix through a reviewed pull request and verify the new deployment. The owner controls merges and hosting settings.
