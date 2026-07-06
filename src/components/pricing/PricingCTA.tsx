import { MarketingCTA } from "@/components/shared";
import { routes } from "@/lib/routes";

export default function PricingCTA() {
  return (
    <MarketingCTA
      title="Free until billing is real."
      primary={{ label: "Talk to us", href: routes.demo }}
      secondary={{ label: "Book a demo", href: routes.demo, icon: "↗" }}
    />
  );
}
