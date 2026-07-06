import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type MockupShadow = "primary" | "purple" | "green" | "rust" | "warning" | "float";

const shadowClasses: Record<MockupShadow, string> = {
  primary: "kb-mockup-shadow-primary",
  purple: "kb-mockup-shadow-purple",
  green: "kb-mockup-shadow-green",
  rust: "kb-mockup-shadow-rust",
  warning: "kb-mockup-shadow-warning",
  float: "kb-mockup-shadow-float",
};

interface MockupCardProps {
  children: ReactNode;
  shadow?: MockupShadow;
  className?: string;
}

export default function MockupCard({ children, shadow = "primary", className }: MockupCardProps) {
  return (
    <div className={cn("kb-mockup-card", shadowClasses[shadow], className)}>
      {children}
    </div>
  );
}
