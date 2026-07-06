import { MarketingCTA } from "@/components/shared";
import { routes } from "@/lib/routes";

const brandDots = [
  "bg-primary",
  "bg-brand-purple",
  "bg-brand-green",
  "bg-brand-rust",
  "bg-warning",
  "bg-error",
  "border border-dashed border-text-muted bg-transparent",
];

export default function CompanyCTA() {
  return (
    <MarketingCTA
      title="Complete billing in a box."
      primary={{ label: "Start free", href: routes.startFree }}
      secondary={{ label: "hello@kribana.com", href: routes.mailto, icon: "↗" }}
    >
      <div className="flex gap-2">
        {brandDots.map((dotClass, index) => (
          <span key={index} className={`h-[22px] w-[22px] rounded ${dotClass}`} />
        ))}
      </div>
    </MarketingCTA>
  );
}
