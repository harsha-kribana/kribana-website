import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionEyebrowProps {
  children: ReactNode;
  variant?: "light" | "dark" | "on-dark" | "wide";
  className?: string;
}

export default function SectionEyebrow({
  children,
  variant = "light",
  className,
}: SectionEyebrowProps) {
  return (
    <span
      className={cn(
        "kb-eyebrow",
        variant === "dark" && "kb-eyebrow--dark",
        variant === "on-dark" && "kb-eyebrow--on-dark",
        variant === "wide" && "kb-eyebrow--wide",
        className
      )}
    >
      {children}
    </span>
  );
}
