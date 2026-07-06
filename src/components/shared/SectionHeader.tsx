import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import SectionEyebrow from "./SectionEyebrow";

type TitleSize = "section" | "problem" | "manifesto";

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  variant?: "light" | "dark";
  titleSize?: TitleSize;
  className?: string;
  contentClassName?: string;
  revealDelay?: number;
  descriptionRevealDelay?: number;
}

const titleSizeClasses: Record<TitleSize, string> = {
  section: "font-bold kb-heading-section",
  problem: "font-extrabold text-on-dark-muted kb-heading-problem",
  manifesto: "font-extrabold uppercase kb-heading-manifesto",
};

/** Reusable class for section h2 headings — `clamp(28px, 5vw, 42px)` via `kb-heading-section`. */
export const sectionHeadingClassName = titleSizeClasses.section;

export default function SectionHeader({
  eyebrow,
  title,
  description,
  variant = "light",
  titleSize = "section",
  className,
  contentClassName,
  revealDelay = 0,
  descriptionRevealDelay,
}: SectionHeaderProps) {
  return (
    <div
      data-reveal={revealDelay}
      className={cn("flex flex-col gap-4 md:gap-5", className)}
    >
      <SectionEyebrow variant={variant === "dark" ? "dark" : "light"}>{eyebrow}</SectionEyebrow>
      <div className={cn("flex flex-col gap-4", contentClassName)}>
        <h2
          className={cn(
            "m-0",
            titleSizeClasses[titleSize],
            variant === "dark" && titleSize === "section" && "text-white"
          )}
        >
          {title}
        </h2>
        {description ? (
          <div
            data-reveal={descriptionRevealDelay ?? revealDelay + 0.1}
            className={cn(
              "m-0 text-base text-pretty kb-body",
              variant === "dark" ? "max-w-[620px] text-text-soft" : "text-text-secondary"
            )}
          >
            {description}
          </div>
        ) : null}
      </div>
    </div>
  );
}
