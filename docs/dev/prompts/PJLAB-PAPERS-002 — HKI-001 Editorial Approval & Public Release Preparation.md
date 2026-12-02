# PJLAB-PAPERS-002 — HKI-001 Editorial Approval & Public Release Preparation

## Authorization Record

On December 2, 2026, the author completed the review of HKI-001 — The Human Knowledge Incorporation Society — and explicitly approved its publication as the initial author-reviewed version.

PJLAB-PAPERS-001 implementation has been completed and technically validated.

## Objective

Prepare HKI-001 for its first official public release through the Payload Journey LAB Papers repository.

## 1. Editorial State Transition

Record the transition:

Author Review Pending → Author Approved → Release Candidate

Preserve the original foundation date: December 2, 2026.

Retain version 0.1 as the initial author-reviewed version unless existing document governance requires another version identifier.

Preserve author attribution and AI collaboration disclosure.

Do not modify the approved intellectual content.

## 2. Canonical Document

Source:

`docs/research/hki/the-human-knowledge-incorporation-society.html`

Canonical public route:

`/papers/the-human-knowledge-incorporation-society`

Reconcile the previously proposed HKI route inside the document with the implemented Papers route.

Maintain a single authoritative document source.

## 3. Bibliographic Verification Gate

Verify all bibliographic references against their original sources.

Check titles, authors, publication dates, DOI identifiers, URLs and whether the referenced sources support the associated claims.

Identify any discrepancies, unsupported references or unverified claims.

Do not silently rewrite approved intellectual content.

If material discrepancies are found, document them and stop the public release preparation pending author review.

## 4. Publication Metadata

Update the canonical HTML, publication catalog and route renderer consistently.

Prepare:

- Author-reviewed editorial status.
- Canonical URL.
- Article structured data.
- Author and version metadata.
- Appropriate search engine and social discovery metadata.
- Actual publication date, only once publication occurs.

Do not imply peer review or scientific validation.

## 5. Indexing and Discoverability

Following successful bibliographic verification:

- Remove draft noindex and nofollow directives.
- Reconcile HTTP X-Robots-Tag headers.
- Include the publication in the sitemap.
- Ensure discovery through the Papers landing page.
- Adapt the existing draft-only renderer to support approved publications without compromising future draft isolation.
- Preserve server-readable HTML.

## 6. Validation

Execute all existing relevant validation commands, including:

- Lint.
- Typecheck.
- Production build.
- Papers verification.
- Navigation discovery verification.
- Public information architecture verification.
- Desktop and mobile browser validation.
- Canonical source integrity verification.
- Metadata, sitemap and indexing verification.

Update verification scripts to accommodate both draft and approved publication states.

## 7. Scope and Release Governance

Do not refactor unrelated functionality.

Preserve the existing PJLAB design system.

Do not commit, push or deploy during this task.

Editorial approval has been granted. Technical release authorization remains a separate gate.

## 8. Delivery

Produce:

`docs/dev/PJLAB-PAPERS-002-release-preparation.md`

Include the authorization record, bibliographic verification evidence, modified files, metadata changes, validation results, screenshots, canonical document SHA-256 hash and remaining blockers.

Expected final status:

**HKI-001 — Author Approved · Local Release Candidate Verified**

If any mandatory gate fails, report the actual state instead.

Human direction · AI collaboration · Experimental validation.