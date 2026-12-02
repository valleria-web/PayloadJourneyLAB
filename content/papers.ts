import type { Paper } from "@/lib/paper-publication";

export const papers = [{
  id: "HKI-001",
  slug: "the-human-knowledge-incorporation-society",
  title: "The Human Knowledge Incorporation Society",
  subtitle: "What if learning becomes the work of the future?",
  type: "Foundational Essay",
  initiative: "Human Knowledge Integration (HKI)",
  foundationDate: "2026-12-02",
  version: "0.1",
  language: "Portuguese (Brazil)",
  languageCode: "pt-BR",
  author: { name: "Valéria dos Santos Reiser", idPath: "/lab#founder" },
  status: "Author Approved",
  bibliographyVerified: true,
  releaseStage: "Release Candidate",
  source: "docs/research/hki/the-human-knowledge-incorporation-society.html",
}] as const satisfies readonly Paper[];

