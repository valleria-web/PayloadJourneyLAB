# HKI Economics & Research Grant Publication Integration

Date: December 7, 2026. **Publication Integration Verified · Ready for Deployment**.

## Executive summary and author approval

HKI-004 and HKI-GRANT-001 version 0.1 are integrated into the existing Papers catalog and canonical HTML renderer. Valéria dos Santos Reiser approved both on December 7, 2026, authorizing external accessibility. Their creation date remains December 6, 2026. The grant remains **Author Approved · Not Submitted**. No grant submission, funding, partnership or experimental outcome is claimed.

## Authoritative source verification

Both supplied source fingerprints matched before editing:

| Document | Original SHA-256 |
| --- | --- |
| HKI-004 | `19484673d52e7de64ca781f61ffc6eec3ef0bfc155816595a4c5671569dc1ea4` |
| HKI-GRANT-001 | `cc30bf73350ad9854f6f976f3c27d3de68f5c19545c3f112338bf12ab9fc8867` |

The grant's actual authoritative source is `docs/research/hki/hki-research-grant-proposal.html`, rather than the ticket's expected `grants/` subdirectory. Its exact fingerprint establishes the reviewed source; it was retained in place without creating a duplicate.

## Routes, catalog and relationships

- `/papers/the-economics-of-human-knowledge-incorporation` uses the existing single-slug route.
- `/papers/hki/research-grant-proposal` uses an explicit nested route and the same shared renderer, catalog and publication-state checks.
- `/papers` has six cards in conceptual order: Philosophy, Society, Transition, Economics, Experiment, Evidence. The grant is HKI-GRANT-001, never HKI-005, with the CTA **Read Research Proposal**.
- Each canonical HTML document has collection navigation to the other five items; the current item is identified with `aria-current`. HKI-001 links directly to both new documents.
- Existing evidence review status and the publication states of HKI-001–003 remain unchanged.

## Editorial metadata and content preservation

Added canonical URLs, author approval date, version, collection position, conceptual role, release stage and social metadata. Document control records author approval as a new event while preserving original creation/version information. The grant's internal-only restriction is replaced by external-access authorization; submission remains a separate state in visible text, HTML metadata and JSON-LD.

Both sources retain `noindex, nofollow` and remain outside the sitemap under the existing policy: editorial approval alone does not establish independent bibliography verification. A bibliography audit was outside this integration ticket. Existing indexed documents retain their previous policy. No actual publication date has been assigned.

Every approved substantive section was compared byte-for-byte before and after integration. All styles and SVG diagrams are unchanged. Exceptions are document-control metadata/history, collection navigation, and the grant bibliography's editorial description of HKI-004/public accessibility; scientific citations and approved research arguments are preserved. The economics scenarios, ADF, UBI/UHI distinctions, KIM, limitations and falsification criteria remain intact. The grant retains its ten participants, twelve-week schedule, €8,250 illustrative request, compensation, independent assessment, ethics and exploratory limitations.

[Source integrity evidence](evidence/hki-economics-grant/source-integrity.json) records original/current hashes, unchanged sections and narrowly scoped editorial exceptions for all six documents. Earlier evidence snapshots remain historical records.

## Files and Git diff summary

- Updated `content/papers.ts`, `lib/paper-publication.ts`, `app/papers/page.tsx`, and `app/papers/[slug]/route.ts`; added `app/papers/hki/research-grant-proposal/route.ts`.
- Integrated the two supplied HTML sources; changed only collection navigation in the four existing HKI documents.
- Updated `docs/research/README.md` and the Papers/evidence regression scripts; added the economics/grant verifier and npm command.
- Added this report and integrity/browser/screenshot evidence in `docs/dev/evidence/hki-economics-grant/`.
- Pre-existing deleted/untracked report pairs under `docs/dev/` and `docs/dev/prompts/` are user moves and were preserved. No commit, push or deployment was performed.

## Validation

| Gate | Result |
| --- | --- |
| `npm run lint` | Passed; no warnings/errors |
| `npm run build` | Passed; both routes generated; type checking passed |
| `npm run verify:papers` | Passed: exact source rendering, metadata, relationships, sitemap, approval isolation and 404 |
| `npm run verify:hki-evidence` | Passed: all six sources, evidence status, IDs and collection fragments |
| `npm run verify:hki-economics-grant` | Passed: ordered cards, reciprocal navigation, metadata, source hashes and Not Submitted |
| Navigation discovery / public information architecture | Passed against production build: 19 routes and internal links |
| Desktop/mobile browser | 1440, 390 and 320 px; four requested journeys, six cards, keyboard collection navigation, no page overflow/errors |
| `git diff --check` | Passed |

The build emitted a non-fatal webpack cache snapshot warning; compilation, static generation and exit status succeeded. Browser testing uses a local production server on port 3217. The initial mobile harness selected the hidden desktop header link; opening the mobile navigation and selecting its visible Papers link corrected the harness without changing the product.

## Desktop and mobile screenshots

| View | Desktop | Mobile |
| --- | --- | --- |
| Papers catalog | [1440 px](evidence/hki-economics-grant/papers-1440.png) | [390 px](evidence/hki-economics-grant/papers-390.png) |
| Economics | [1440 px](evidence/hki-economics-grant/economics-1440.png) | [390 px](evidence/hki-economics-grant/economics-390.png) |
| Grant | [1440 px](evidence/hki-economics-grant/grant-1440.png) | [390 px](evidence/hki-economics-grant/grant-390.png) |
| Grant budget | [1440 px](evidence/hki-economics-grant/grant-budget-1440.png) | [390 px](evidence/hki-economics-grant/grant-budget-390.png) |

[Browser results](evidence/hki-economics-grant/browser.json).

Reproduce browser checks with `node scripts/verify-hki-economics-browser.cjs` and Playwright/Chrome available. Set `PLAYWRIGHT_MODULE` to an existing Playwright installation if it is not locally installed; this task used the existing npm cache installation without changing dependencies.

## External endpoint verification and pending actions

Follow-up, December 7 at 16:42 UTC: [Production verification report](HKI-production-verification.md) records actual HTTP 404 responses for both new documents and a four-card live catalog. Production publication remains unverified; the evidence below describes the earlier integration-time check.

No `.github`/`.vercel` deployment configuration or deployment script was found. The repository does not establish an operational deployment workflow or deployed commit provenance. The ticket permits the Ready for Deployment fallback; no release gates were bypassed.

On December 7, 2026, external read-only checks of both expected canonical URLs returned “not accessible via this tool.” This is inconclusive, not proof of an HTTP 404 or a verified release. Local production responses are HTTP 200, but public publication is **not verified**.

Pending: execute the repository owner's established deployment process, verify both canonical endpoints and navigation against this release, and only then record the actual production date. Grant submission remains outside this authorization. Indexation requires the separate bibliography-verification condition already enforced by the publication policy.
