import { redirect } from "next/navigation";
import { docsGuide } from "@/data/docsGuide";

export default function DocsGuidePage() {
  redirect(`/docs/guide/${docsGuide[0].id}`);
}
