# PJLAB-PAPERS-001 — Activate Papers Repository

## Context

Payload Journey LAB is expanding its intellectual and research documentation through a new initiative called **Human Knowledge Integration (HKI)**.

Its first foundational document has been created and is expected at:

`docs/research/hki/the-human-knowledge-incorporation-society.html`

The website previously considered a Papers section, which may currently be disabled or disconnected due to the absence of publications.

## Objective

Recover or activate the Papers section of the PJLAB website and integrate HKI-001 as its first publication entry.

## 1. Structural Investigation

Before implementation:

- Inspect the existing information architecture.
- Locate previous definitions, routes, navigation entries, components and configuration related to Papers or Whitepapers.
- Identify why the section is currently disconnected.
- Verify the existence and integrity of the HKI-001 HTML document.
- Reuse existing infrastructure wherever appropriate.

Do not create redundant architecture if suitable components already exist.

## 2. Public Routes

Establish the following target routes, subject to reconciliation with existing routing conventions:

- `/papers`
- `/papers/the-human-knowledge-incorporation-society`

The Papers landing page must be accessible through the existing frontend navigation.

If a previous canonical route exists, document the routing decision and preserve compatibility where appropriate.

## 3. Papers Landing Page

Create a clean, scalable publication repository consistent with the current PJLAB visual identity.

The repository must accommodate future:

- Foundational essays
- White papers
- Theoretical proposals
- Scientific investigations
- Experimental reports
- Methodological publications

Avoid empty sections and unnecessary placeholders.

## 4. First Publication — HKI-001

Integrate the following publication:

**Title:** The Human Knowledge Incorporation Society

**Subtitle:** What if learning becomes the work of the future?

**Document ID:** HKI-001

**Type:** Foundational Essay

**Initiative:** Human Knowledge Integration (HKI)

**Foundation Date:** December 2, 2026

**Version:** 0.1

**Language:** Portuguese (Brazil)

**Status:** Author Review Pending

Provide a functional Read Paper action linking to the document route.

Preserve the original document's content, authorship, diagrams, references and document controls.

## 5. Document Authority

Maintain the canonical document at:

`docs/research/hki/the-human-knowledge-incorporation-society.html`

Implement a reliable mechanism through which the public-facing representation derives from this canonical source.

Avoid independently maintained copies of the document.

Do not rewrite or modify its intellectual content.

## 6. Visual Requirements

- Preserve the existing PJLAB design system.
- Maintain a minimalist, elegant and responsive presentation.
- Preserve the document's pink and blue visual identity.
- Reuse existing typography, navigation and layout conventions.
- Ensure compatibility with desktop and mobile devices.

## 7. Semantic Identity and Discoverability

Prepare the publication infrastructure for human and AI accessibility.

Ensure:

- Semantic HTML.
- Descriptive routes.
- Appropriate page metadata.
- Accessible navigation.
- Server-readable document content.
- Appropriate ScholarlyArticle or Article structured data, without unsupported scientific or publication claims.
- Consistency with existing PJLAB semantic identity governance.

The document is still under author review. Preserve its noindex directive and exclude the draft publication from the public sitemap until editorial approval.

## 8. Scope Restrictions

- Do not refactor unrelated website sections.
- Do not modify existing methodologies or experiments.
- Do not introduce new dependencies unnecessarily.
- Do not create a separate HKI application or website.
- Do not publish unapproved documents.
- Do not commit, push or deploy without explicit authorization.

## 9. Validation

Verify:

- Navigation accessibility.
- Papers landing page.
- Functional publication link.
- Complete document rendering.
- Canonical source integrity.
- Responsive layout.
- Metadata and indexing controls.
- Absence of regressions.
- Successful lint, typecheck and production build, using the existing project commands.

Capture desktop and mobile screenshots.

## 10. Delivery

Provide an implementation report containing:

- Structural findings.
- Architecture and routing decisions.
- Files created and modified.
- Validation results.
- Screenshots.
- Publication readiness.
- Remaining editorial or technical blockers.

Final status: **Review Pending**

The objective is to establish the foundational publication infrastructure of Payload Journey LAB, not merely to display an isolated HTML document.

Human direction · AI collaboration · Experimental validation.