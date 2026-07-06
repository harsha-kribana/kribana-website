import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionVariant = "white" | "dark" | "soft";
type SectionPadding = "hero" | "standard" | "large" | "compact" | "platform" | "cta" | "feature" | "use-cases" | "none";

const paddingClasses: Record<SectionPadding, string> = {
  hero: "kb-section--hero",
  standard: "kb-section--standard",
  large: "kb-section--large",
  compact: "kb-section--compact",
  platform: "kb-section--platform",
  cta: "kb-section--cta",
  feature: "kb-section--feature",
  "use-cases": "kb-section--use-cases",
  none: "",
};

const variantClasses: Record<SectionVariant, string> = {
  white: "kb-section--white",
  dark: "kb-section--dark",
  soft: "kb-section--soft",
};

interface SectionShellProps {
  id?: string;
  variant?: SectionVariant;
  padding?: SectionPadding;
  className?: string;
  children: ReactNode;
}

export default function SectionShell({
  id,
  variant = "white",
  padding = "standard",
  className,
  children,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn("kb-section", variantClasses[variant], paddingClasses[padding], className)}
    >
      {children}
    </section>
  );
}
