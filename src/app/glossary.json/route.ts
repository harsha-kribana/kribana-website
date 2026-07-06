import { exportGlossaryJson } from "@/knowledge/exporters/glossary";

export const dynamic = "force-static";

export function GET() {
  return new Response(exportGlossaryJson(), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
