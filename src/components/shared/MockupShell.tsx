import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import MockupCard from "./MockupCard";

type MockupShadow = "primary" | "purple" | "green" | "rust" | "warning" | "float";

interface MockupShellProps {
  children: ReactNode;
  className?: string;
  shadow: MockupShadow;
  maxWidth?: string;
  revealDelay?: number;
  card?: boolean;
}

export default function MockupShell({
  children,
  className,
  shadow,
  maxWidth = "max-w-full",
  revealDelay,
  card = true,
}: MockupShellProps) {
  return (
    <div data-reveal={revealDelay} className={cn("kb-mockup-shell", className)}>
      {card ? (
        <MockupCard shadow={shadow} className={cn("mx-auto w-full", maxWidth)}>
          {children}
        </MockupCard>
      ) : (
        <div className={cn("mx-auto w-full", maxWidth)}>{children}</div>
      )}
    </div>
  );
}
