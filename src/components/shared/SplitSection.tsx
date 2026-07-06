import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SplitSectionProps {
  children: ReactNode;
  className?: string;
  align?: "center" | "start";
}

interface SplitColumnProps {
  children: ReactNode;
  className?: string;
}

export default function SplitSection({
  children,
  className,
  align = "center",
}: SplitSectionProps) {
  return (
    <div
      className={cn(
        "kb-split-layout",
        align === "center" ? "items-center" : "items-start",
        className
      )}
    >
      {children}
    </div>
  );
}

export function SplitColumn({ children, className }: SplitColumnProps) {
  return <div className={cn("kb-split-column", className)}>{children}</div>;
}
