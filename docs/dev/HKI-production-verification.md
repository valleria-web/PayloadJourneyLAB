# HKI Production Verification Report

**Result: Author Approved · Production Publication Not Verified.**

Checked December 7, 2026 at 16:42 UTC (17:42 Europe/Berlin), using direct HTTPS GET requests and Chrome at 1440 px and 390 px. Responses and screenshots establish that production does not match the locally validated economics/grant release.

| Canonical endpoint | HTTP | Production observation |
| --- | --- | --- |
| `/papers/the-economics-of-human-knowledge-incorporation` | **404** | Generic “This page could not be found”; approved document absent |
| `/papers/hki/research-grant-proposal` | **404** | Generic “This page could not be found”; approved proposal absent |
| `/papers` | **200** | Correct catalog canonical, but only **four cards**, not six |

The live catalog contains HKI-001, HKI-002, HKI-003 and Research References & Contemporary Evidence. HKI-004 and HKI-GRANT-001 are missing on both desktop and mobile. Both new endpoints return the generic error page with a homepage canonical and `robots=noindex`, rather than the expected document canonical and `noindex, nofollow` policy. This error-page metadata does not verify the approved documents' indexing state.

The four existing collection endpoints return HTTP 200. HKI-001–003 link to the earlier collection but lack both new destinations; the evidence page likewise lacks the new links. Reciprocal six-document navigation therefore fails. Each existing source differs from the current local source after removing generated JSON-LD. The missing cards, routes and navigation confirm that the validated release is not reflected in the observed production responses; the exact deployed commit was not established.

No source, indexing configuration, approval status or grant submission status was changed. The local grant remains **Author Approved · Not Submitted**, and both local new documents retain `noindex, nofollow`. **No production publication date was recorded.** December 7 is the verification attempt date, not a confirmed publication date.

## Production evidence

- [HTTP status, response headers, hashes, canonical metadata, navigation and browser results](evidence/hki-production-2026-12-07/verification.json).
- Captured response HTML: [economics](evidence/hki-production-2026-12-07/response-3.html), [grant](evidence/hki-production-2026-12-07/response-4.html), [catalog](evidence/hki-production-2026-12-07/response-6.html). Existing collection captures are in the same directory.
- Catalog screenshots: [desktop](evidence/hki-production-2026-12-07/papers-1440.png), [mobile](evidence/hki-production-2026-12-07/papers-390.png).
- Economics screenshots: [desktop](evidence/hki-production-2026-12-07/economics-1440.png), [mobile](evidence/hki-production-2026-12-07/economics-390.png).
- Grant screenshots: [desktop](evidence/hki-production-2026-12-07/grant-1440.png), [mobile](evidence/hki-production-2026-12-07/grant-390.png).

The web reader was inconclusive and sandboxed HTTPS initially returned EACCES. Authorized direct network checks then succeeded; the findings above are actual production HTTP/browser evidence, not inferred from those tool limitations. Existing release verifiers failed against production, consistent with the captured discrepancies.

**Required next action:** deploy/promote the locally validated economics/grant release to the canonical production domain, then repeat these checks. Record publication only once both pages, all six cards, canonical metadata, noindex policy, grant status and reciprocal navigation match the approved release.
