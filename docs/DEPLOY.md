# Deployment runbook

This is the 90-day handover document. A competent maintainer should be able to deploy the site without the original author.

## Prerequisites

- GitHub account with write access to `rinchen/trinitarian-order`.
- Python 3.11 or later.
- Node.js 20 or later.
- Git.

## Local verification

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements-dev.txt
npm ci
.venv/bin/ruff check scripts tests
npm run lint
python3 scripts/check_trisagion.py
python3 -m unittest discover -s tests -v
./scripts/stage_site.sh
```

`stage_site.sh` writes `_site/`, which is gitignored.

## Deploy

1. Push to `main`.
2. `.github/workflows/pages.yml` stages the site and deploys `_site/` to `gh-pages`.
3. In Settings, Pages must be set to deploy from the `gh-pages` branch, root.
4. In Settings, Actions must have read and write workflow permissions.
5. Verify the production URL: https://rinchen.github.io/trinitarian-order/

## Preview

Same-repo pull requests deploy to `/trinitarian-order/pr-preview/pr-N/`. Fork PRs do not deploy. Previews share the production `github.io` origin, so treat preview HTML and JavaScript as untrusted.

## Rollback

1. Revert the offending commit on `main`.
2. Push the revert.
3. `pages.yml` redeploys the previous content.
4. If Actions is unavailable, push the known-good `_site/` content to `gh-pages` manually.

## Secrets and accounts

- No runtime secrets.
- Deployment uses the GitHub Actions token.
- No custom domain, DNS, server, or database.

## Known limitations

GitHub Pages cannot set custom HTTP headers. `frame-ancestors`, HSTS, and `X-Content-Type-Options` are not enforceable. The site uses a meta CSP.

## Handover test

No second maintainer is designated, so this checklist has not been performed by anyone other than the maintainer. Until it is, the C7 deployment test is partial.

- [ ] Clone the repository.
- [ ] Run the local verification commands.
- [ ] Stage the site.
- [ ] Deploy a fork to GitHub Pages.
- [ ] Confirm the pages, assets, fonts, and ICS file load.
- [ ] Record the result.
