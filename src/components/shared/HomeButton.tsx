import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "warning" | "inverted";

interface HomeButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "kb-btn-primary",
  secondary: "kb-btn-secondary",
  warning: "kb-btn-warning",
  inverted: "kb-btn-inverted",
};

export default function HomeButton({
  href,
  children,
  variant = "primary",
  className,
}: HomeButtonProps) {
  return (
    <a href={href} className={cn(variantClasses[variant], className)}>
      {children}
    </a>
  );
}
