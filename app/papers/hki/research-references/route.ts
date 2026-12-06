import { readFile } from "node:fs/promises";
import path from "node:path";
import { hkiEvidence } from "@/content/hki-evidence";
import { siteConfig } from "@/config/site";
import { renderPaper } from "@/lib/paper-publication";

export const dynamic = "force-static";

export async function GET() {
  const source = await readFile(path.join(process.cwd(), hkiEvidence.source), "utf8");
  const { html, headers } = renderPaper(source, hkiEvidence, siteConfig.origin);
  return new Response(html, { headers });
}
