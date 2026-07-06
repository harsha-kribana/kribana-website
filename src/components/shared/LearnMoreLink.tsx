import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface LearnMoreLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export default function LearnMoreLink({ href, children, className }: LearnMoreLinkProps) {
  return (
    <a href={href} className={cn("kb-learn-more", className)}>
      {children} <span aria-hidden="true">→</span>
    </a>
  );
}
