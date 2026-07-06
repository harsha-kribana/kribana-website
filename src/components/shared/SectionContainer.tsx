import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export default function SectionContainer({ className, children, ...props }: SectionContainerProps) {
  return (
    <div className={cn("kb-container", className)} {...props}>
      {children}
    </div>
  );
}
