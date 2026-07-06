import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface HorizontalScrollProps {
  children: ReactNode;
  className?: string;
  revealDelay?: number;
  lenisPrevent?: boolean;
}

export default function HorizontalScroll({
  children,
  className,
  revealDelay,
  lenisPrevent = false,
}: HorizontalScrollProps) {
  return (
    <div
      data-reveal={revealDelay}
      data-lenis-prevent={lenisPrevent ? true : undefined}
      className={cn("kb-snap-scroll kb-snap-scroll--wide", className)}
    >
      <div className="kb-hscroll-track">{children}</div>
    </div>
  );
}
