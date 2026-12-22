import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const source = await readFile(
    path.join(process.cwd(), "docs/The Structural Map Hypothesis/The_Structural_Map_Hypothesis.html"),
    "utf8",
  );

  return new Response(source, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
