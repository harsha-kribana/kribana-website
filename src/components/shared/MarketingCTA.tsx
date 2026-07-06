import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import HomeButton from "./HomeButton";
import SectionContainer from "./SectionContainer";
import SectionShell from "./SectionShell";

interface MarketingCTAProps {
  title: string;
  variant?: "white" | "soft";
  className?: string;
  children?: ReactNode;
  primary: { label: string; href: string; icon?: string };
  secondary: { label: string; href: string; icon?: string };
}

export default function MarketingCTA({
  title,
  variant = "white",
  className,
  children,
  primary,
  secondary,
}: MarketingCTAProps) {
  return (
    <SectionShell variant={variant} padding="cta" className={className}>
      <SectionContainer className="flex flex-col gap-7">
        <h2 className="cta-title m-0 max-w-[980px]">{title}</h2>
        {children}
        <div className="flex flex-col gap-3 sm:flex-row">
          <HomeButton href={primary.href}>
            {primary.label} <span aria-hidden="true">{primary.icon ?? "→"}</span>
          </HomeButton>
          <HomeButton href={secondary.href} variant="secondary" className="break-all sm:break-normal">
            {secondary.label} <span aria-hidden="true">{secondary.icon ?? "→"}</span>
          </HomeButton>
        </div>
      </SectionContainer>
    </SectionShell>
  );
}
