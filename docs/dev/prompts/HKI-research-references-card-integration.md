# HKI — Research References Card Integration

December 6, 2026 · **Review Pending**

## Files modified and before/after

`app/papers/page.tsx` replaces the isolated introductory reference link with a fourth documentary card immediately after HKI-003, within the HKI section. The existing card rendering loop, spacing, typography, borders, status badge, responsive grid and Button are reused. No additional card component was introduced.

The card uses the requested category, title, subtitle, description, initiative and document type, with **Explore References** linking to `/papers/hki/research-references`. Actual status comes from `hkiEvidence`: **Author Review Pending · Draft**.

This is a display-only collection addition. The three-paper publication catalog, canonical reference source, contextual links, endpoint, canonical URL, metadata and indexing policy remain unchanged. No HKI-004 identifier or duplicate introductory link is added.

## Validation results

| Check | Result |
| --- | --- |
| Lint | Passed without warnings/errors. |
| Production build | Passed, including type validation; 31 generated pages. Non-fatal webpack cache snapshot warnings. |
| `verify:papers` | Passed: all three existing publications and catalog/policy regressions. |
| `verify:hki-evidence` | Passed: reference endpoint, source integrity, internal fragments and indexing isolation. |
| `verify:navigation-discovery` | Passed: existing navigation and internal route validation. |
| Browser | Passed at 1440, 390 and 320 px: four ordered cards, three Read Paper actions, exactly one reference CTA, unchanged status, no overflow and keyboard navigation to the correct endpoint. |
| `git diff --check` | Passed. |

## Screenshots

- [Card desktop](evidence/hki-reference-card/card-1440.png) · [mobile](evidence/hki-reference-card/card-390.png).
- [Full catalog desktop](evidence/hki-reference-card/papers-1440.png) · [mobile](evidence/hki-reference-card/papers-390.png).
- [Browser results](evidence/hki-reference-card/browser.json).

Desktop and mobile cards were visually inspected. The isolated mobile card capture hides the sticky header during screenshot capture only to avoid obscuring the title; application styles are unchanged.

## Git diff summary

One application file changed (12 insertions, 7 deletions), plus this report and browser evidence. The user-provided ticket is preserved. No dependencies or publication-policy changes. No commit, push or deployment performed.
