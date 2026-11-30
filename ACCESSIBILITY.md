# Accessibility

## Target

The site targets WCAG 2.2 Level AA.

## Current status

No formal accessibility audit has been completed. The site has the following baseline:

- semantic landmarks, headings, and a skip link;
- `lang` attributes, including `lang="it"` for Italian texts;
- visible focus styles and reduced-motion support;
- no inline styles and a restrictive CSP;
- print styles for the calendar and prayers;
- text alternatives for decorative and informational images.

## Known limitations

- The site is English-first. Italian texts are marked, but navigation and guidance are not translated.
- The feast-day table and print layout have not been tested with a screen reader.
- No formal keyboard, zoom, or contrast audit has been recorded.
- The site makes no formal conformance claim.

## Reporting a barrier

Open a GitHub issue with the page, the barrier, and the assistive technology you used. The target response time is 14 days. A GitHub account is required to submit an issue; readers without an account can read the public issue record.

## Planned checks

- Automated axe scan on every page.
- Manual keyboard traversal.
- Screen-reader pass on the calendar and prayer pages.
- 200 percent zoom and narrow-viewport check.
