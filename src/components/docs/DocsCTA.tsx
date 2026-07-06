import { MarketingCTA } from "@/components/shared";
import { routes } from "@/lib/routes";

export default function DocsCTA() {
  return (
    <MarketingCTA
      variant="soft"
      className="border-t border-border"
      title="Five minutes to first event."
      primary={{ label: "Get an API key", href: routes.getStarted }}
      secondary={{ label: "Talk to an engineer", href: routes.mailto, icon: "↗" }}
    />
  );
}
