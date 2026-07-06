import { MarketingCTA } from "@/components/shared";
import { routes } from "@/lib/routes";

export default function AgentCTA() {
  return (
    <MarketingCTA
      variant="soft"
      className="border-t border-border"
      title="Let the agent take the night shift."
      primary={{ label: "Start free", href: routes.startFree }}
      secondary={{ label: "See pricing", href: routes.pricing }}
    />
  );
}
