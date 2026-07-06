import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import LearnMoreLink from "./LearnMoreLink";

interface FeatureCopyProps {
  badge: string;
  badgeClassName: string;
  title: ReactNode;
  description: ReactNode;
  secondaryDescription?: ReactNode;
  tags?: string[];
  tagClassName?: string;
  cta?: { label: string; href: string };
  revealDelay?: number;
  className?: string;
}

export default function FeatureCopy({
  badge,
  badgeClassName,
  title,
  description,
  secondaryDescription,
  tags,
  tagClassName,
  cta,
  revealDelay = 0,
  className,
}: FeatureCopyProps) {
  return (
    <div
      data-reveal={revealDelay}
      className={cn("flex flex-col items-start gap-5", className)}
    >
      <span className={cn("kb-feature-badge text-white", badgeClassName)}>{badge}</span>
      <h2 className="m-0 font-extrabold uppercase tracking-[-0.015em] kb-heading-display">{title}</h2>
      <p className="m-0 text-base text-text-secondary text-pretty kb-body">{description}</p>
      {tags?.length ? (
        <div className="kb-tag-wrap">
          {tags.map((tag) => (
            <span key={tag} className={cn("rounded py-2 px-3.5 text-xs font-medium", tagClassName)}>
              {tag}
            </span>
          ))}
        </div>
      ) : null}
      {secondaryDescription ? (
        <p className="m-0 text-sm text-text-secondary kb-body">{secondaryDescription}</p>
      ) : null}
      {cta ? <LearnMoreLink href={cta.href}>{cta.label}</LearnMoreLink> : null}
    </div>
  );
}
