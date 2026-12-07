import { readFile } from "node:fs/promises";
import path from "node:path";
import { papers } from "@/content/papers";
import { siteConfig } from "@/config/site";
import { renderPaper } from "@/lib/paper-publication";

export const dynamic = "force-static";

export async function GET() {
  const paper = papers.find(entry => entry.id === "HKI-GRANT-001");
  if (!paper) throw new Error("Missing HKI grant publication metadata");
  const source = await readFile(path.join(process.cwd(), paper.source), "utf8");
  const { html, headers } = renderPaper(source, paper, siteConfig.origin, papers);
  return new Response(html, { headers });
}
