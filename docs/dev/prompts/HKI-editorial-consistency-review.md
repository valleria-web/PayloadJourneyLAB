# HKI — Editorial Consistency Review

Date: December 4, 2026 · **Final status: Review Pending**

## Executive Summary

Standardized 21 current institutional occurrences to **Human Knowledge Incorporation (HKI)** across the catalog, research index and HKI-001, HKI-002 and HKI-003 canonical documents. This is a terminology revision, not scientific validation or a publication-state transition. Each document records the revision date separately from its unchanged foundation date and approval history.

Canonical Portuguese equivalent: **Incorporação Humana do Conhecimento**. Public communication signature: **Human Knowledge Incorporation — The Work of the Future.** The supplied foundational definitions guide the review; they were not inserted into every paper or used to expand scientific claims.

## Files Inspected

Discovery searched tracked Markdown, HTML, TypeScript, JavaScript, JSON, YAML and text files throughout the repository, followed by an explicit search across docs, app, components, content, config, lib and scripts. Build output, dependency caches and ignored temporary snapshots are not editorial sources. The user-provided ticket was read separately and preserved unchanged. No AGENTS.md was found.

Relevant sources inspected:

- `content/papers.ts`, `app/papers/page.tsx`, `app/papers/[slug]/route.ts`, `lib/paper-publication.ts` and `scripts/verify-papers.mjs`.
- All three HTML documents in `docs/research/hki/`, including their metadata, document controls, cross-references and technical terminology.
- `docs/research/README.md`, previous Papers implementation reports, public information architecture and original Papers prompts.
- HKI-003's LAB Drops communication reference: no obsolete institutional name in that passage; preserved.

The catalog drives the repository landing page and static route generation. The route reads canonical HTML directly at build time; the shared renderer adds JSON-LD. Updating catalog and canonical sources therefore updates visible text and derived series schema without a duplicate public HTML copy. HKI-003 remains absent from the catalog and has no generated public route.

## Terminology Findings and Before / After

[Occurrence-level evidence](evidence/hki-editorial/findings.json) records original file, line, character offset, semantic context and classification. Offsets distinguish occurrences in compact single-line HTML.

| Location | Before | After / decision |
| --- | --- | --- |
| Catalog, four occurrences | Human Knowledge Integration in initiative and series fields | Human Knowledge Incorporation |
| Research index, one occurrence | Old initiative heading | Canonical initiative heading |
| HKI-001, six occurrences | Old description, series metadata, initiative labels, abstract and footer | Canonical institutional name |
| HKI-002, seven occurrences | Old series, initiative, institutional diagram caption, record, foundation link description and footer | Canonical institutional name |
| HKI-003, three occurrences | Old initiative labels and footer | Canonical institutional name; draft restrictions unchanged |
| Original Papers prompts, six occurrences | Original task specifications | Historical reference — preserve |
| Current editorial ticket, two occurrences | Explicit deprecated-name contract | Historical/task reference — preserve |

The HKI-002 label “Education · Human Knowledge Integration” names the initiative at the center of the institutional architecture; it was standardized. The separate “Collective Knowledge Integration” stage describes documentation, transmission and new questions, and was preserved as a technical process. No unresolved ambiguous occurrence was found.

## Preserved Technical and Historical References

Human Understanding Gap (two occurrences), Evidence of human knowledge acquisition and Collective Knowledge Integration remain unchanged. No standalone Knowledge Internalization or Knowledge Assimilation occurrence was found in the research sources; the task's terminology contract remains intact. KIM, KIS, investigation domains, protocols, assessment rubric, citations, references and hypothetical framing are unchanged.

Original prompts, previous reports, screenshots and historical integrity hashes were not rewritten. Their wording and hashes describe earlier repository states. Remaining deprecated-name occurrences are confined to original task records and this review's explicit before/after evidence, not current institutional presentation.

## Files Modified

- `content/papers.ts`: four institutional strings; no identity, route, approval or indexing changes.
- `docs/research/README.md`: canonical heading, index review date/version and link to this report.
- `docs/research/hki/the-human-knowledge-incorporation-society.html`.
- `docs/research/hki/the-human-knowledge-incorporation-society-in-practice.html`.
- `docs/research/hki/building-the-human-knowledge-incorporation-society.html`.
- New report and `docs/dev/evidence/hki-editorial/findings.json` / `browser.json`.

Each HTML change consists only of classified institutional substitutions and a dated editorial-history paragraph within its existing document-control section. The paragraph records pending author review of this revision without changing the existing document state. No new layout, styles, routes or functionality were introduced.

## Validation Results

Source comparisons passed for all three documents: CSS, SVG diagrams, href targets, IDs and robots directives are identical; reversing the reviewed terminology changes and removing the editorial note reproduces the original text. This also preserves dates, version, authorship, references, experimental claims and protocols. HKI-001 and HKI-002 remain Author Approved / Release Candidate; HKI-003 remains Brainstorming Draft / Author Review Pending with noindex, nofollow.

| Check | Result |
| --- | --- |
| `npm.cmd run lint` | Passed; no warnings or errors. |
| `npx.cmd tsc --noEmit` | Passed. |
| `npm.cmd run build` | Passed; 29 generated pages, only the existing two publication routes. Non-fatal webpack cache snapshot warnings. |
| `npm.cmd run verify:papers` | Passed; canonical source integrity, metadata/schema, sitemap, independent draft gates, publication dates and unknown-route 404. |
| `npm.cmd run verify:navigation-discovery` | Passed; 19 canonical site routes and six primary navigation entries. |
| `npm.cmd run verify:public-information-architecture` | Passed; metadata, links/fragments and reserved-route restrictions. |
| Browser checks | All three canonical HTML documents passed terminology and horizontal-overflow checks at 1440, 390 and 320 px; [results](evidence/hki-editorial/browser.json). |
| Repository terminology rescan | No unexplained obsolete institutional occurrences in current sources. Historical prompts and review evidence retain the old wording intentionally. |
| `git diff --check` | Passed. |

HTTP regressions used the local production build at `http://127.0.0.1:3217`. Browser checks loaded canonical HTML directly, including HKI-003 without exposing a new public route. Visual preservation is supported by identical styles/SVGs and viewport overflow checks; no pixel-perfect screenshot comparison is claimed.

## Pending Author Decisions

Author review of this editorial revision remains pending as required by the ticket. No ambiguous terminology decision blocks delivery. No commit, push or deployment was performed.

## Final Git Diff Summary

Five existing files changed: 18 insertions and 16 deletions (compact HTML lines contain multiple substitutions). Three new review/evidence files accompany the changes. The pre-existing untracked user ticket remains untouched. Application logic, dependencies and verification scripts are unchanged.
