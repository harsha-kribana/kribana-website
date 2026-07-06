import { MarketingCTA } from "@/components/shared";
import { routes } from "@/lib/routes";

export default function AboutCTA() {
  return (
    <MarketingCTA
      variant="soft"
      className="border-t border-border"
      title="Stop building billing. Start running it."
      primary={{ label: "Book a call", href: routes.demo }}
      secondary={{ label: "Explore the platform", href: routes.platform }}
    />
  );
}
