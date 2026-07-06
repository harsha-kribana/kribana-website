import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import HomeButton from "./HomeButton";

interface PricingTierCardProps {
  name: string;
  price: string;
  subtitle: string;
  features: string[];
  cta: { label: string; href: string; variant: "primary" | "secondary" | "warning"; icon?: string };
  highlighted?: boolean;
  badge?: string;
}

export default function PricingTierCard({
  name,
  price,
  subtitle,
  features,
  cta,
  highlighted = false,
  badge,
}: PricingTierCardProps) {
  return (
    <div
      className={cn(
        "kb-card-lift flex min-h-full flex-col gap-6 rounded-lg border px-6 py-9 md:px-8",
        highlighted ? "border-ink bg-ink text-white" : "border-border"
      )}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold">{name}</span>
          {badge ? (
            <span className="rounded-xl bg-warning px-2.5 py-0.5 text-xs font-medium text-ink">
              {badge}
            </span>
          ) : null}
        </div>
        <span className="text-[42px] font-extrabold tracking-[-0.01em]">{price}</span>
        <span className={cn("text-xs", highlighted ? "text-on-dark-muted" : "text-text-secondary")}>
          {subtitle}
        </span>
      </div>
      <div className={cn("flex flex-1 flex-col gap-2.5 text-sm", highlighted ? "text-text-soft" : "text-text-secondary")}>
        {features.map((feature) => (
          <span key={feature}>✓ {feature}</span>
        ))}
      </div>
      <HomeButton href={cta.href} variant={cta.variant} className="mt-auto w-full">
        {cta.label} <span aria-hidden="true">{cta.icon ?? "→"}</span>
      </HomeButton>
    </div>
  );
}

interface DayOnePanelProps {
  number: number;
  bgClassName: string;
  eyebrow: string;
  title: ReactNode;
  items: string[];
  footer: string;
}

export function DayOnePanel({
  number,
  bgClassName,
  eyebrow,
  title,
  items,
  footer,
}: DayOnePanelProps) {
  return (
    <div
      className={cn(
        "relative flex h-full flex-col gap-6 overflow-hidden rounded-lg p-6 text-white md:py-11 md:px-10 lg:rounded-none",
        bgClassName
      )}
    >
      <span className="kb-panel-number">{number}</span>
      <div className="flex flex-col gap-2.5">
        <span className="text-xs font-semibold uppercase tracking-[0.15em] text-white">{eyebrow}</span>
        <span className="text-3xl font-extrabold uppercase leading-[1.05] tracking-[-0.01em] md:text-[30px]">
          {title}
        </span>
      </div>
      <div className="flex flex-col text-sm font-medium">
        {items.map((item, index) => (
          <span
            key={item}
            className={cn("kb-panel-list-item", index === items.length - 1 && "border-b-0")}
          >
            {item}
          </span>
        ))}
      </div>
      <span className="kb-panel-footer">{footer}</span>
    </div>
  );
}
