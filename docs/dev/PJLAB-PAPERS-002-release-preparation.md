# PJLAB-PAPERS-002 — HKI-001 Release Preparation

Review date: December 2, 2026 (Europe/Berlin).

**Current status: HKI-001 — Author Approved · Local Release Candidate Verified.**

## Approved continuation — current implementation

After reviewing the findings below, the author explicitly instructed: **“Author reviewed and approved, continue”**. The previously blocked bibliography gate is resolved. The original stopped audit is retained below as historical evidence; its unchanged-source and draft-state statements describe that earlier checkpoint only.

Transition: **Author Review Pending → Author Approved → Release Candidate**. Version 0.1 and the December 2, 2026 foundation date are retained. Technical release authorization remains separate; no commit, push or deployment has occurred.

### Corrections and metadata applied

- Reference [8] now credits Haines, M. (2020), removes the individual-authorship placeholder and records the source's August 4, 2020 date. Its title, journal, volume/issue, URL and policy-proposal classification remain intact.
- Reference [3] now credits the International Commission on the Futures of Education, identifies UNESCO as publisher and links to the official 2021 report introduction. Reference [2] retains its valid 2025 online-first year.
- The canonical document reconciles its earlier proposed HKI route with `/papers/the-human-knowledge-incorporation-society`, records author approval and release-candidate status, and preserves attribution and AI collaboration disclosure.
- Canonical, Open Graph and Twitter metadata are prepared. Article JSON-LD now includes the author with the existing `/lab#founder` identity, version, canonical URL, language, identifier and editorial/release status. No peer-review or scientific-validation claims are introduced.
- HTML robots metadata and HTTP X-Robots-Tag now agree on `index, follow`. The approved candidate is included in the local sitemap; the Papers landing page shows its current status.
- A shared publication policy requires author approval, verified bibliography and Release Candidate or Published stage for indexing. Future drafts remain noindex and outside the sitemap. Source/catalog indexing disagreement fails the build; an approved document must have its canonical URL.
- No actual publication date has been assigned. The renderer rejects a publication date on a release candidate and requires the actual date for Published stage. Record that date and state only when authorized publication occurs, then rebuild. The foundation date is not a publication-date substitute.

### Current source integrity

Canonical source: `docs/research/hki/the-human-knowledge-incorporation-society.html`.

Before SHA-256: `2908940536287d2d9b7d675b8b2c2ce47d3b6df7bb2b597933379da03666393b`.

Release candidate SHA-256: `98f04f09feca0de5f672f0c33a3e5d4f68896079d2122d788359572017833f8f`.

All **13 intellectual sections**, **three SVG diagrams**, and the **Human direction / AI collaboration disclosure** are byte-for-byte unchanged from the pre-release source. Changes are limited to the approved bibliography corrections, editorial controls and discovery metadata. The complete served document equals the canonical source after removing the renderer's added JSON-LD. No independently maintained public copy exists. [Integrity evidence](img/papers-002-release/source-integrity.json).

### Files changed during the approved continuation

- Canonical HKI-001 HTML: approved bibliography, editorial controls and canonical/social metadata.
- `content/papers.ts`: typed author-approved catalog record with bibliography verification and release stage.
- `lib/paper-publication.ts` (new): shared indexing policy, consistency guards, Article rendering and publication-date checks.
- `app/papers/[slug]/route.ts`: use the shared renderer while reading the canonical source at build time.
- `app/papers/page.tsx`: current editorial/release status and accurate explanatory text.
- `app/sitemap.ts`: include only eligible publication entries.
- `content/public-information-architecture.ts`: current Papers lifecycle.
- `scripts/verify-papers.mjs`: approved/draft states, exact source and sitemap membership, metadata and date guards.
- `scripts/verify-navigation-discovery.mjs` and `scripts/verify-public-information-architecture.mjs`: preserve site-route assertions while delegating exact individual-publication sitemap membership to the state-aware Papers verifier.
- `docs/research/README.md` and the public information architecture document: current editorial/indexing governance.
- This report and new evidence in `docs/dev/img/papers-002-release/`. Earlier screenshots in `papers-002/` remain historical blocked-state evidence.

Existing uncommitted ticket 001 work was preserved. No new dependency, unrelated refactor, methodology change or experiment change was introduced. Ignored local scripts in `.tmp/` performed the controlled edits, before/after comparison and browser screenshots.

### Current validation

| Check | Result |
| --- | --- |
| `npm.cmd run lint` | Passed; no ESLint warnings or errors. |
| `npx.cmd tsc --noEmit` | Passed. |
| `npm.cmd run build` | Passed; 28 static pages generated. |
| `npm.cmd run verify:papers` | Passed: source-derived response, author/version/canonical/social metadata, indexing header, exact publication sitemap membership, future-draft isolation, fail-closed gates, publication-date guards and unknown-slug 404. |
| `npm.cmd run verify:navigation-discovery` | Passed across 19 existing site routes and six primary navigation entries; the paper URL is verified separately. |
| `npm.cmd run verify:public-information-architecture` | Passed: site metadata, links/fragments and existing semantic assertions. |
| Intellectual-content integrity | Passed: 13 sections, three diagrams and collaboration disclosure unchanged. |
| Desktop/mobile browser checks | Passed in headless Chrome at 1440, 1024, 390 and 320 px: menu/Escape behavior, Read Paper navigation, all 15 document sections, valid fragment targets, indexable robots metadata and no horizontal overflow. |

Tests ran against the local production server at `http://127.0.0.1:3217`. Synthetic state fixtures exercise future drafts without creating public draft routes. No approved-release test is claimed from the earlier stopped checkpoint. Non-fatal webpack cache snapshot warnings remain; they did not prevent the build.

### Release-candidate screenshots and remaining gate

- [Repository — desktop](img/papers-002-release/repository-1440.png)
- [Repository — mobile](img/papers-002-release/repository-390.png)
- [Document — desktop](img/papers-002-release/document-1440.png)
- [Document — mobile](img/papers-002-release/document-390.png)
- [Browser results](img/papers-002-release/validation.json)

The bibliographic review blocker is resolved. **Technical release authorization remains required. No commit, push or deployment was performed.** Actual publication date remains unset until publication.

---

## Historical checkpoint — initial blocked audit

The following sections record the first pass, before the author approved the identified bibliographic corrections. They are superseded by the current implementation and validation above.

## Authorization and gate decision

The [ticket](prompts/PJLAB-PAPERS-002%20%E2%80%94%20HKI-001%20Editorial%20Approval%20%26%20Public%20Release%20Preparation.md) records that the author approved version 0.1 on December 2, 2026 as the initial author-reviewed version. This approval is recognized here; it does not authorize deployment or imply peer review or scientific validation.

Editorial history: **Author Review Pending → Author Approved**. The transition to **Release Candidate** is withheld because bibliographic verification identified an attribution discrepancy requiring author review. Foundation date and version remain December 2, 2026 and 0.1.

Section 3 instructs: “If material discrepancies are found, document them and stop the public release preparation pending author review.” Reference [8] attributes a personally authored article to its publishing organization and still contains an unresolved author placeholder. Correct attribution is a mandatory check in this ticket. This report treats that mismatch as material to bibliographic integrity, without alleging that the source is fabricated or that its associated broad claim is false.

No approved intellectual content or bibliography was silently rewritten. The canonical HTML, catalog, renderer, sitemap and verification scripts retain the previous draft state while this gate is unresolved. Consequently their displayed “Author Review Pending” label is the unchanged pre-release implementation snapshot; the newer author approval is recorded in this report and must be propagated when preparation resumes.

## Bibliographic verification evidence

All eight cited works were located on original publisher, institutional, author, or repository sources. The assessment below distinguishes bibliographic identity from support for the narrow claims actually made in HKI-001; it does not independently reproduce the cited research or validate the HKI hypothesis.

| Ref. | Original-source evidence and metadata | Associated HKI claim and assessment |
| --- | --- | --- |
| [1] | Lisa Messeri and M. J. Crockett, *Artificial intelligence and illusions of understanding in scientific research*. Nature 627, 49–58; published online March 6, 2024, issue March 7. DOI `10.1038/s41586-024-07146-0`. [Publisher record](https://www.nature.com/articles/s41586-024-07146-0); [author-hosted original paper](https://www.crockettlab.org/s/MesseriCrockett_2024_Nature.pdf). | The `gap` section says the authors discuss illusions of understanding in AI-mediated scientific research. Supported by the paper's stated argument. Title, authors, year, pages and DOI match. Direct publisher opening failed in the browsing tool; publisher-indexed text and the author-hosted paper supplied evidence. |
| [2] | Mark Coeckelbergh, *AI and Epistemic Agency: How AI Influences Belief Revision and Its Normative Implications*. DOI `10.1080/02691728.2025.2466164`. [Publisher abstract and metadata](https://www.tandfonline.com/doi/abs/10.1080/02691728.2025.2466164), [publisher PDF](https://www.tandfonline.com/doi/pdf/10.1080/02691728.2025.2466164), [author bibliography](https://coeckelbergh.net/journal-articles/). Online publication March 18, 2025; assigned to Social Epistemology 40(1), 59–71, 2026. | The `authority` section invokes philosophical examination of epistemic autonomy. Supported by the article's analysis of AI's effects on belief formation/revision and agency. The cited 2025 year is valid for online-first publication, not evidence of a nonexistent work. Distinguish it from the 2026 issue year if expanding the citation. Direct full-page access failed, but original publisher indexed metadata/PDF and the author's list were available. |
| [3] | *Reimagining Our Futures Together: A New Social Contract for Education*, International Commission on the Futures of Education, UNESCO, 2021. [Official report introduction](https://www.unesco.org/en/articles/reimagining-our-futures-together-new-social-contract-education?hub=84596), [official release explanation](https://www.unesco.org/en/articles/new-unesco-flagship-report-calls-reinventing-education). [Currently cited URL](https://www.unesco.org/en/futures-education/new-social-contract) now describes a subsequent governance project/collection. | The `education` section presents lifelong education as an antecedent. UNESCO's report explanation supports lifelong quality education and education as a public good. The work/year exist, but the current link does not directly identify the cited report. This is a link-target discrepancy, not an unsupported education claim. The institutional commission is identified by UNESCO as the report's creator; UNESCO is the publishing institution. |
| [4] | Hamsa Bastani, Osbert Bastani, Alp Sungu, Haosen Ge, Özge Kabakcı and Rei Mariman. *Generative AI without guardrails can harm learning: Evidence from high school mathematics*. PNAS 122(26), e2422633122, June 25, 2025. DOI `10.1073/pnas.2422633122`. [Publisher full article](https://www.pnas.org/doi/10.1073/pnas.2422633122). | The `education` section says poorly designed assistance can harm subsequent performance without AI in school mathematics. Supported: the unrestricted GPT Base group performed worse on the later unassisted assessment; the tutor guardrails mitigated that negative effect. The essay preserves this contextual scope. Title, first-author abbreviation, year and DOI match. |
| [5] | Collin Burns, Pavel Izmailov, Jan Hendrik Kirchner, Bowen Baker, Leo Gao, Leopold Aschenbrenner, Yining Chen, Adrien Ecoffet, Manas Joglekar, Jan Leike, Ilya Sutskever and Jeffrey Wu. *Weak-to-Strong Generalization: Eliciting Strong Capabilities With Weak Supervision*. ICML 2024, PMLR 235, 4971–5012, July 21–27. [Original proceedings](https://proceedings.mlr.press/v235/burns24b.html). No DOI is asserted in HKI-001. | The `authority` section invokes the difficulty of weaker supervision of stronger systems, without claiming a general solution. Supported by the original abstract's model-supervision experiments and limitations. Bibliographic fields match; `et al.` is a valid abbreviation of the author list. |
| [6] | Christian Catalini, Xiang Hui and Jane Wu, *Some Simple Economics of AGI*. [arXiv:2602.20946](https://arxiv.org/abs/2602.20946), submitted February 24, 2026; v2 February 25. Repository DOI `10.48550/arXiv.2602.20946`. | The `gap` section attributes an economic execution/verification gap to this work. Supported by its explicit account of human verification constraints relative to automated execution. Title, authors, year and arXiv identifier match. It remains described as a working paper/preprint; no journal publication is inferred. |
| [7] | Moritz Diener, Daniel Hendriks, Philipp Spitzer, Gerhard Satzger, Joshua Holstein and Wei Sun, *Today's Work, Tomorrow's Workforce: Incentivizing Learning in AI-Assisted Work*. [arXiv:2611.06346](https://arxiv.org/abs/2611.06346), submitted November 4, 2026; v2 November 6. Repository DOI `10.48550/arXiv.2611.06346`. | The `economy` section invokes incentive models for acquiring and retaining skills in AI-assisted work. Supported by the theoretical model's independent-practice incentives. All listed authors, title, year and identifier match. Its theoretical/preprint qualification is appropriate. |
| [8] | **Michael Haines**, *Creating the Learning-Knowledge Economy: Paying People to Learn*. New Economy Journal, volume 2, issue 4, August 4, 2020. [Original publisher article](https://www.neweconomy.org.au/journal/issues/vol2/iss4/creating-the-learning-knowledge-economy/). No DOI is supplied by the cited entry or the displayed article. | The `economy` section's claim that paid-learning proposals have precedents is supported. However, the bibliography credits New Economy Network Australia and leaves individual authorship unresolved. The publisher explicitly names Michael Haines. **Author-attribution discrepancy: gate blocked pending review.** This does not establish that the broader HKI synthesis lacks originality. |

No fabricated reference or clear mismatch between the cited sources and the essay's narrow attributed claims was established. HKI's own proposed economic architecture, learning model, and software experiment remain hypotheses and proposals; the references do not validate them as tested outcomes.

## Concrete editorial corrections for review — not applied

1. Reference [8]: change the author from `New Economy Network Australia (2020)` to `Haines, M. (2020)`; retain the title, journal, volume/issue, URL and policy-proposal classification; remove the now-resolved individual-authorship placeholder. The original source dates the article August 4, 2020.
2. Reference [3]: replace the later-project link with the official 2021 report introduction linked above. For precise institutional credit, use `International Commission on the Futures of Education (2021)` with UNESCO as publisher.
3. Reference [2]: no mandatory year correction is established. If adding volume 40(1), pages 59–71, distinguish the 2026 issue date from the March 18, 2025 online publication date.

These are proposed bibliographic corrections, not changes to the essay's intellectual argument. Author review of the findings is required by the ticket before resuming public release preparation.

## Source integrity and metadata state

Canonical file: `docs/research/hki/the-human-knowledge-incorporation-society.html`.

SHA-256 before this task: `2908940536287D2D9B7D675B8B2C2CE47D3B6DF7BB2B597933379DA03666393B`.

SHA-256 after verification: `2908940536287D2D9B7D675B8B2C2CE47D3B6DF7BB2B597933379DA03666393B` (identical).

The source is preserved, including authorship, AI collaboration disclosure, diagrams, foundation date and version. The prior proposed `/hki/...` route inside the document remains unreconciled because public release preparation stopped at the bibliography gate. The intended canonical public route remains `/papers/the-human-knowledge-incorporation-society`.

No metadata/indexing changes were made: canonical source meta and HTTP header remain `noindex, nofollow`; the paper stays outside the sitemap; the Papers landing page remains discoverable; existing Article JSON-LD retains the prior draft status. No actual publication date has been invented. Approved-publication rendering, state-dependent verification and sitemap inclusion are deferred until the gate passes.

## Validation and screenshots

These checks were rerun for ticket 002 against the local production build. They verify preservation of the draft implementation, not completion of the blocked release-candidate transition.

| Check | Result |
| --- | --- |
| `npm.cmd run lint` | Passed; no ESLint warnings or errors. |
| `npx.cmd tsc --noEmit` | Passed; repository has no separate typecheck script. |
| `npm.cmd run build` | Passed; 28 static pages generated. Non-fatal webpack cache snapshot warnings remain. |
| `npm.cmd run verify:papers` | Passed; served HTML equals the canonical source after removing the renderer's JSON-LD addition; current draft metadata, header, sitemap exclusion, navigation and unknown-slug 404 checks passed. |
| `npm.cmd run verify:navigation-discovery` | Passed; 19 canonical routes, six primary navigation entries, existing redirect and discovery checks. |
| `npm.cmd run verify:public-information-architecture` | Passed; route metadata, internal links/fragments and existing semantic assertions. |
| Canonical SHA-256 | Unchanged before/after; value recorded above. |
| `git diff --check` | Passed; Git emitted only line-ending normalization notices. |
| Desktop/mobile browser checks | Passed in headless Chrome at 1440, 1024, 390 and 320 px: menu/Escape behavior, Read Paper navigation, no horizontal overflow, 15 document sections, valid internal anchors and preserved robots directive. |

The server-based commands used `http://127.0.0.1:3217` through the existing `PAPERS_VERIFY_URL` default and explicit `NAVIGATION_VERIFY_URL` / `IA_VERIFY_URL` environment variables. Approved-publication and future-draft isolation checks are not claimed: implementation of that state transition was deferred at the mandatory gate.

Fresh screenshots of the unchanged draft state:

- [Repository — desktop](img/papers-002/repository-1440.png)
- [Repository — mobile](img/papers-002/repository-390.png)
- [Document — desktop](img/papers-002/document-1440.png)
- [Document — mobile](img/papers-002/document-390.png)
- [Browser results](img/papers-002/validation.json)

## Files changed in this task

- This report records the approval, source evidence, proposed corrections and gate outcome.
- New current-state browser evidence is saved under `docs/dev/img/papers-002/`, separate from ticket 001 artifacts.
- A local ignored `.tmp/verify-papers-002-browser.cjs` reuses the previous browser checks with that new output directory.
- Existing uncommitted ticket 001 work is preserved. No application source, canonical HTML, catalog or tracked verification script was changed by ticket 002.

No commit, push or deployment was performed. Remaining gates: author review of these bibliographic findings; resume editorial/metadata/indexing changes; verify both draft and approved states; then obtain separate technical release authorization. **Author Approved does not yet mean Local Release Candidate Verified.**
