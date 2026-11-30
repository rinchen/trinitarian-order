# Security policy

## Supported scope

This policy covers the static site in this repository, including its HTML, CSS, JavaScript, build and deploy scripts, and GitHub Actions workflows.

## Reporting a vulnerability

1. Use GitHub private vulnerability reporting on the repository Security tab, if it is available.
2. If private reporting is unavailable, open a GitHub issue that describes the affected page or file without publishing exploit details, and ask for a private channel.
3. Do not include personal data, credentials, or third-party data in a public issue.

No email address is published. GitHub is the only contact channel.

## What to report

- Cross-site scripting or content injection in site JavaScript.
- CSP or mixed-content weaknesses.
- Supply-chain or dependency issues.
- Defacement or unauthorized content changes.
- Preview deployments that could affect the production origin.
- Broken access control or exposed secrets.

## Response targets

- Acknowledge: within 7 days.
- Triage: within 30 days.
- Fix or mitigation: as soon as practicable, with a public note when appropriate.

These are targets, not guarantees. The project has one maintainer and no successor.

## Safe harbor

Good-faith research that respects privacy, avoids service disruption, and does not exfiltrate data will not be pursued. Do not test against third-party sites or GitHub infrastructure.

## Out of scope

- GitHub platform vulnerabilities.
- Third-party sites linked from the site.
- Social engineering.
- Denial-of-service testing.

## Secrets

The repository contains no runtime secrets. Deployment uses the GitHub Actions token and the repository's Pages settings.
