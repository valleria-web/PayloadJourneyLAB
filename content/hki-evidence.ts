import type { Paper } from "@/lib/paper-publication";

// Documentary supplement, separate from the three author-approved papers.
export const hkiEvidence = {
  id: "HKI-REF-001",
  slug: "hki/research-references",
  title: "HKI — Research References & Contemporary Evidence",
  subtitle: "Fontes, classificações, limites e questões abertas da investigação HKI.",
  type: "Documentary Evidence Review",
  initiative: "Human Knowledge Incorporation (HKI)",
  foundationDate: "2026-12-06",
  version: "0.1",
  language: "Portuguese (Brazil)",
  languageCode: "pt-BR",
  author: { name: "Payload Journey LAB", idPath: "/lab", type: "Organization" },
  status: "Author Review Pending",
  bibliographyVerified: false, // Original Musk post remains inaccessible; do not imply full verification.
  releaseStage: "Draft",
  source: "docs/research/hki/research-references.html",
} as const satisfies Paper;
