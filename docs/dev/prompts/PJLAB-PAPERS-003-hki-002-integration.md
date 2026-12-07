# PJLAB-PAPERS-003 — HKI-002 Integration & Semantic Document Relationship

Date: December 3, 2026 (Europe/Berlin).

Status: **HKI-002 — Author Approved · Integrated · Local Release Candidate Verified**.

## Authorization and structural findings

The PJLAB-PAPERS-003 ticket records the author's December 3, 2026 approval of HKI-002 as its initial author-reviewed version. This supersedes the older draft labels in the supplied HTML. Version 0.1 and the December 2, 2026 foundation/consolidation date are retained; author approval is separately recorded as December 3. No public release date is assigned.

Both canonical sources existed. HKI-001 matched the prior verified release candidate (SHA-256 below) with author-approved/indexable metadata. HKI-002 contained the expected title, subtitle, type, author, language, version and foundation date, but its hero, robots metadata, document controls and approval-history sentence still described an earlier draft. Those editorial controls are reconciled with the explicit ticket authorization. The attribution to Valéria dos Santos Reiser and the description of AI collaboration in dialogue, organization and writing remain intact.

The existing Next.js publication catalog, static HTML route handler, renderer, metadata policy and sitemap already support multiple entries. They are reused. The sitemap and static route list automatically incorporate the new catalog entry; no parallel renderer, application, source copy or dependency was added.

The workspace already contained an uncommitted change to HKI-002 and the new ticket prompt. Integrity comparisons use the actual supplied working-tree source, preserving that pre-existing work, rather than resetting it to HEAD.

## Repository and semantic relationships

The Papers landing page now groups publications by an optional series and sorts each series by its conceptual position:

1. **HKI-001 — The Philosophy**: Why should humanity consider this society?
2. **HKI-002 — The Society**: How could this society function?

Each card retains full title, subtitle, document ID, type, author approval date, foundation date, language, version, status and Read Paper action. Its explanatory note is specific to the publication: HKI-002 is presented as a conceptual simulation without demonstrated economic feasibility, empirical validation or peer-review claims. Publication dates are not confused with foundation or approval dates. Series are optional; unrelated papers use an independent-research group only when such entries exist. No empty sections or HKI-003 placeholders appear.

The canonical HTML of HKI-001 includes an accessible continuation aside with the exact requested title and question, linking directly to `/papers/the-human-knowledge-incorporation-society-in-practice`. HKI-002 includes an accessible foundational-document aside linking directly to `/papers/the-human-knowledge-incorporation-society`. Both use existing document styling and English language annotations, named headings and ordinary keyboard-accessible anchors. These additions sit outside the approved article sections.

Article structured data uses a shared `CreativeWorkSeries` identity at `/papers#hki`, series positions 1 and 2, a `citation` from HKI-002 to its foundation, and a `mentions` relationship from HKI-001 to its continuation. This follows the documented semantics of [CreativeWorkSeries](https://schema.org/CreativeWorkSeries), [position](https://schema.org/position), [citation](https://schema.org/citation) and [mentions](https://schema.org/mentions). It does not claim that a continuation is part of the text of the founding article. Related targets are resolved from the catalog; unknown references fail, and non-indexable targets are omitted from relationship schema.

HKI-003 has not been added to the catalog, routes, navigation, schema or sitemap. Existing HKI-001 publication-date and technical-release restrictions remain in effect.

## Bibliographic and attribution verification

HKI-002 has **no independent external bibliography, DOI citations or named third-party research attribution**. Its only documentary reference is HKI-001. The reference's title/subtitle, December 2, 2026 origin, conceptual relationship and canonical endpoint were checked against the local canonical HKI-001 and the [approved bibliography/release preparation record](PJLAB-PAPERS-002-release-preparation.md).

The source explicitly identifies the 2026–2046 horizon as a conceptual scenario, its family examples as fictional, its generational labels as illustrative without adopted birth boundaries, and its economic mechanisms as unproven proposals. Its science, education and governance proposals are not presented as externally established empirical results. No new externally attributed factual claim requiring an additional bibliographic source was identified in this integration review. There is no material reference discrepancy blocking indexing. `bibliographyVerified: true` records this bounded reference/attribution check; it does not certify the hypotheses or their economic feasibility.

HKI-001's existing eight-reference bibliography and approved corrections are unchanged. This ticket does not claim a new systematic literature review or independent replication of any research. HKI-002's original basis-section warning that deployment was not verified remains truthful: this task verifies local routes, not a public deployment.

## Publication controls

HKI-002 now records Author Approved / Release Candidate, canonical URL, version, research series, position 02, conceptual role The Society, parent HKI-001 and author approval date. Open Graph and Twitter metadata are prepared. Both HTML and HTTP robots directives agree on `index, follow`, and the approved entry is eligible for sitemap inclusion through the existing shared policy.

Each document's approval, bibliography verification and release stage remain independent. Neither series membership nor parent approval grants indexing to a draft. Synthetic tests exercise holding either document independently, pending approval, missing bibliography verification, mismatched source robots metadata, unknown references, omitted draft relationship metadata and publication-date guards. Synthetic documents never become public routes or source files.

Neither document receives `datePublished`; both remain local release candidates. The author's editorial authorization does not bypass the separate technical release gate. No commit, push or deployment was performed.

## Source integrity and hashes

| Source | Before integration SHA-256 | After integration SHA-256 |
| --- | --- | --- |
| HKI-001 | `98f04f09feca0de5f672f0c33a3e5d4f68896079d2122d788359572017833f8f` | `e9534d4f261d43a73cecd1e0d31ca2b901674f1d062e8f2053ade229d97dedd5` |
| HKI-002 | `e1b439a35d9f0005a5916fb15628646ca8b69e41755862ac4e632c17cd001188` | `b4c136b91435afbd9741c66f2b2964dcac2653e229cd13b515d280d328754488` |

HKI-001's entire 15 article sections are unchanged, including bibliography and document controls. Only series metadata and the external continuation aside were added. HKI-002's 13 intellectual/basis sections are unchanged; its document-control section, hero status and head metadata were reconciled with approval, and the foundation aside was added. An existing trailing space after its closing HTML tag was removed. Both sources retain their original CSS and every diagram block (three for HKI-001, five for HKI-002). The renderer preserves all canonical source bytes except its additive JSON-LD script. [Integrity evidence](img/papers-003/source-integrity.json).

## Files created and modified

- `content/papers.ts`: HKI-002 entry, series/role/question metadata, approval date and reciprocal relationship records.
- `lib/paper-publication.ts`: optional series fields, ordered grouping and catalog-resolved relationship schema; existing indexing/date policy preserved.
- `app/papers/page.tsx`: series grouping, conceptual order, contextual notes and data-derived dates.
- `app/papers/[slug]/route.ts`: pass the existing catalog to the shared renderer for relationship resolution.
- `docs/research/hki/the-human-knowledge-incorporation-society.html`: series metadata and continuation aside.
- `docs/research/hki/the-human-knowledge-incorporation-society-in-practice.html`: approval/indexing/social metadata, editorial controls and foundation aside.
- `scripts/verify-papers.mjs`: both endpoints, metadata consistency, reciprocal links/schema, independent controls, series ordering, unrelated-paper support and HKI-003 exclusion.
- `docs/research/README.md` and `docs/product/website/information-architecture/public-information-architecture-v1.0.md`: current series integration and release governance.
- This report and evidence under `docs/dev/img/papers-003/`.

Ignored local `.tmp/` scripts retain pre-edit snapshots and run browser/integrity checks. No change was required to the sitemap implementation or navigation/architecture regression scripts because they already delegate exact publication membership to the Papers verifier.

## Validation

| Check | Result |
| --- | --- |
| `npm.cmd run lint` | Passed; no ESLint warnings or errors. |
| `npx.cmd tsc --noEmit` | Passed. |
| `npm.cmd run build` | Passed on the final source with 29 generated pages and both static publication routes. |
| `npm.cmd run verify:papers` | Passed against the final build: both routes, exact canonical source response, catalog/source metadata, reciprocal links/schema, independent controls, exact sitemap membership, series grouping, HKI-003 exclusion and unknown-slug 404. |
| `npm.cmd run verify:navigation-discovery` | Passed across 19 site routes and six primary navigation entries; publication membership is checked separately. |
| `npm.cmd run verify:public-information-architecture` | Passed; existing metadata, internal links/fragments and semantic assertions preserved. |
| Canonical source integrity | Passed; unchanged sections, styles and diagram blocks recorded above. |
| `git diff --check` | Passed after removal of inherited closing-tag trailing whitespace. |
| Desktop/mobile browser checks | Passed at 1440, 1024, 390 and 320 px: no horizontal overflow, intact section anchors, reciprocal keyboard navigation, canonical/indexing metadata and repository actions. Desktop/mobile screenshots captured. |

HTTP tests use a local production server at `http://127.0.0.1:3217` with the existing environment overrides. The initial text-order test was adjusted to ignore React's HTML comment separators; the browser harness now explicitly awaits the destination URL after keyboard navigation. These were test-harness corrections, not document or routing failures. Non-fatal webpack cache snapshot warnings and the existing optional Sharp recommendation do not prevent the build or server checks.

## Screenshots

- [Repository — desktop](img/papers-003/repository-1440.png) · [mobile](img/papers-003/repository-390.png)
- [HKI-001 — desktop](img/papers-003/hki-001-1440.png) · [mobile](img/papers-003/hki-001-390.png)
- [HKI-002 — desktop](img/papers-003/hki-002-1440.png) · [mobile](img/papers-003/hki-002-390.png)
- [HKI-001 continuation — desktop](img/papers-003/hki-001-relationship-1440.png) · [mobile](img/papers-003/hki-001-relationship-390.png)
- [HKI-002 foundation — desktop](img/papers-003/hki-002-relationship-1440.png) · [mobile](img/papers-003/hki-002-relationship-390.png)
- [Browser results](img/papers-003/validation.json)

## Publication readiness

Editorial approval and the bounded reference check are recorded, and final local verification passed. No local integration blocker remains. Technical release authorization is still required for deployment, and actual public release dates must be recorded only when publication occurs. HKI-003 remains outside this integration.
