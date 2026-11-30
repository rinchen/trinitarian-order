# Continuity

## Current status

- Maintainer: Joey Stanford.
- Successor: none designated.
- The maintainer has decided not to appoint a successor at this time.

## Why the risk is bounded

The site is static HTML, CSS, and JavaScript. It is hosted on GitHub Pages from the `gh-pages` branch. It has:

- no server to patch;
- no database;
- no domain registration to renew, because the site uses `rinchen.github.io`;
- no runtime secrets;
- no user accounts or first-party data collection.

If active maintenance stops, the published site remains available. Content may age, links may rot, and dependencies may fall behind.

## If the maintainer is unavailable

1. The site remains online in its last deployed state.
2. A repository admin can disable GitHub Pages in Settings, or make the repository private, to take the site down.
3. A repository admin can add a notice to `index.html` and redeploy, if a suitable person has access.
4. If no one has access, GitHub support is the only remaining route to the account.

## Account and repository recovery

- GitHub account: `rinchen`.
- Repository: `rinchen/trinitarian-order`.
- Pages source: `gh-pages` branch, root.
- Workflows: `.github/workflows/pages.yml` and `preview.yml`.
- Two-factor recovery codes: held privately by the maintainer and not stored in this repository.
- No GitHub account successor is designated.
- No credential escrow is documented.

## Archive and takedown

To archive the site:

1. Add a notice to `index.html` that the site is no longer maintained.
2. Redeploy with `pages.yml` or by pushing to `gh-pages`.
3. Optionally disable Pages.

To take the site down:

1. Disable Pages in Settings.
2. Optionally make the repository private.
3. Optionally delete the `gh-pages` branch.

## Deployment

See `docs/DEPLOY.md`.

## Review

This document is reviewed annually. Last reviewed: 30 November 2026.
