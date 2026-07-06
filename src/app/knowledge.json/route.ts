import { exportKnowledgeJson } from "@/knowledge/exporters/knowledge";

export const dynamic = "force-static";

export function GET() {
  return new Response(exportKnowledgeJson(), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
