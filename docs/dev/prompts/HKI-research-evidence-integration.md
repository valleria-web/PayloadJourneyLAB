# HKI — Research Evidence Integration Report

December 6, 2026 · **Final status: Review Pending**

## Executive summary

Added a critical documentary supplement to each HKI paper and a shared reference index at `/papers/hki/research-references`. Eleven records separate scientific studies, interpretation, public statements, policy proposals, commitments and documented institutional actions. Each includes title, author/institution, publication date, original URL, access date, classification, supported claims, limitations, HKI relevance, related papers and source location.

The original approved philosophical content is preserved in full. Supplements explicitly require author review; previous approval is not represented as approval of the new material. No new empirical HKI result, institutional endorsement or guaranteed financing is claimed.

## Verified sources and classification

The full claim-level record is the [canonical reference index](../research/hki/research-references.html). [Access log](evidence/hki-research/source-access.json) records original URLs, locators, date and access limitations. Research used source pages and document text, not search snippets as proof. Exact source titles/dates replace shorthand task labels where necessary.

| Record | Source and classification | Verification boundary |
| --- | --- | --- |
| REF-SCI-001 | DeepMind Institute essay · Conceptual Research | Distinct from the empirical paper. |
| REF-SCI-001-A | Original AI in Science PDF · Empirical Research | Methods, population, dates, findings and limitations checked against abstract, survey methods and discussion. |
| REF-SCI-002 | DeepMind policy essay · Conceptual Research / Policy Proposal | Implementation statements are explicitly attributed institutional reports, not independent audits. |
| REF-ECO-001 | Musk UHI statement · Public Statement / Policy Proposal | Original X/Twitter endpoint inaccessible; Business Insider attribution is labeled secondary and not original-source verified. |
| REF-ECO-001-A | WEF conversation transcript · Public Statement | Official transcript supplies attributed automation expectations and horizons; it does not verify the separate UHI post. |
| REF-ECO-002 | SpaceX release · Announced Commitment | Eligibility and forward-looking qualifications retained; transfer not established. |
| REF-ECO-003 | Anthropic announcement · Announced Commitment | Kept distinct from the later regulatory record. |
| REF-ECO-003-A | SEC-hosted issuer filing · Documented Implementation / conditional commitment | Exact share class, amount, denominator, conversion assumption, discretion and governance checked in the prospectus. Filing is issuer disclosure, not SEC endorsement or proof of beneficiary distributions. |
| REF-ECO-004 | OpenAI policy page and linked PDF · Policy Proposal / Announced Commitment | June update distinguishes application review from disbursement. No completed grants inferred. |
| REF-CRIT-001 | METR randomized study · Empirical Research / restricted experimental outcome | Counterexample to universal productivity gains, not a result about HKI learning. |
| REF-CRIT-002 | METR follow-up · Empirical Research | Prevents treating the earlier result as timeless; uncertainty from selection remains visible. |

All eight URLs explicitly supplied by the ticket were accessed or attempted. The seven corporate/scientific/regulatory endpoints and the Business Insider page returned readable content. The additional original Musk post could not be read through either X or Twitter. An additional government transcript surfaced in discovery but was inaccessible on opening; it is not used as verified evidence. No inaccessible content was reconstructed.

## Scientific findings and epistemological limits

The scientific evidence supports investigating task-specific bottlenecks; it does not establish a causal or universal improvement in human capability. Survey respondents, interaction logs and model inventories have different units of analysis. Productivity, scientific validation, comprehension and HKI incorporation remain separate constructs. A concern about dependence or loss of skill is not itself a measured population-level effect.

The supplemental METR sources introduce a contrasting setting and a subsequent methodological update. Both are needed to avoid choosing only favorable evidence or freezing an unfavorable result outside its period and task context. No source establishes the effectiveness of KIM or KIS.

## Economic and institutional findings

The index distinguishes a proposed income mechanism, an equity pledge, a disclosed capital contribution and prospective public policy. These are not interchangeable evidence of a universal income system. A company's asset value, future dividends, eligibility rules, governance and actual payments are separate questions. Funding directed at research does not establish that PJLAB is eligible or supported.

The existing conceptual scenario remains a hypothesis. The supplement distinguishes unconditional income from remuneration for HKI activities; financial distribution alone does not demonstrate learning or verification outcomes.

## Convergences, contradictions and open questions

External material offers partial convergence around validation capacity, educational infrastructure and distribution of technological gains. These are editorial comparisons, not claims that institutions adopted HKI. Open questions include retention without assistance, valid assessment, unequal access, opportunity costs, financing sustainability and legitimate governance.

This was a directed review of the requested sources with a methodological counterpoint, not a systematic literature review or independent audit of institutional programs. Vendor perspectives and self-report limitations remain explicit. No evidence here settles the viability of the proposed society.

## Architecture, navigation and indexing

The new static route reads one canonical HTML file and uses the existing `renderPaper` function. It introduces no alternate rendering or publication framework. Its metadata uses the existing Paper policy with Author Review Pending / Draft, `noindex, nofollow`, no publication date and no sitemap entry. It is not a fourth approved paper in the catalog. An optional author type allows the institutional reference index to use Organization schema; existing paper authors remain Person.

The Papers landing page links the index with a Review Pending label. Each paper adds a contextual bibliography section, links to original sources and exact index record fragments, a contents link and a dated editorial-history note. The index links back to relevant papers. All five requested index categories are present, including implementation evidence and limitations.

## Content preservation

[Integrity hashes](evidence/hki-research/source-integrity.json) refer to the current working sources immediately before this task. Removing exactly the added supplement, contents link and editorial-history note reproduces each complete prior HTML file byte-for-byte. Existing bibliography, KIM, KIS, SVGs, CSS, IDs, canonical URLs, approval metadata, foundation dates, revision dates and publication states are unchanged. No substantive philosophical rewrite was made.

The user had moved two earlier reports into `docs/dev/prompts/` before this task. Those moves were preserved; current research-index links were corrected to their new locations.

## Files modified and Git diff summary

- New canonical `docs/research/hki/research-references.html` and metadata `content/hki-evidence.ts`.
- New static route `app/papers/hki/research-references/route.ts` reusing the existing renderer.
- Additions to the three canonical HKI documents and the Papers landing page.
- `lib/paper-publication.ts`: optional institutional author type, preserving Person default.
- Research README, this report and access/integrity evidence.
- `scripts/verify-hki-evidence.mjs` and package script for the new route, anchors, provenance fields and draft isolation.

Pre-existing report deletions/moves are outside this task's diff. No commit, staging, push or deployment performed.

## Validation results

| Check | Result |
| --- | --- |
| `npm.cmd run lint` | Passed; no ESLint warnings/errors. |
| `npx.cmd tsc --noEmit` | Passed. |
| `npm.cmd run build` | Passed; 31 generated pages including the new static reference route. Non-fatal webpack cache snapshot warnings. |
| `npm.cmd run verify:papers` | Passed for all three existing publications, including source equality, schema, reciprocal navigation, sitemap and independent publication gates. |
| `npm.cmd run verify:hki-evidence` | Passed: eleven records, contextual anchors, reciprocal links, source hashes, Organization schema, pending state, robots and sitemap exclusion. |
| `npm.cmd run verify:navigation-discovery` | Passed: existing site navigation and route regressions. |
| `npm.cmd run verify:public-information-architecture` | Passed: metadata and existing internal links/fragments. |
| Browser checks | Passed at 1440, 390 and 320 px: index discovery, record anchors, keyboard contextual navigation from each paper, correct robots and no horizontal overflow. |
| External source review | Requested sources accessed; original Musk X/Twitter post remains explicitly unverified. External accessibility is a dated observation, not a future guarantee. |
| `git diff --check` | Passed. |

HTTP checks used the local production build at `http://127.0.0.1:3217`. Screenshots were captured and mobile index/record rendering inspected:

- [Index desktop](evidence/hki-research/index-1440.png) · [mobile](evidence/hki-research/index-390.png).
- [Regulatory record desktop](evidence/hki-research/regulatory-record-1440.png) · [mobile](evidence/hki-research/regulatory-record-390.png).
- [HKI-003 supplement desktop](evidence/hki-research/supplement-1440.png) · [mobile](evidence/hki-research/supplement-390.png).
- [Browser results](evidence/hki-research/browser.json).

## Pending author decisions

Review the new documentary supplements and comparisons before editorial approval. REF-ECO-001 remains explicitly limited until its original post can be accessed or supplied; the official WEF transcript supports a different set of statements. New source approval must not be inferred from prior paper approval. No operational deployment is authorized by this report.
