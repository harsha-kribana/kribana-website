import { cn } from "@/lib/cn";

export interface StatItem {
  label: string;
  value: string;
  highlight?: boolean;
}

interface StatListProps {
  items: StatItem[];
  variant?: "light" | "dark";
  className?: string;
  rowClassName?: string;
}

export default function StatList({
  items,
  variant = "light",
  className,
  rowClassName,
}: StatListProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      {items.map((stat) => (
        <div
          key={stat.label}
          className={cn(
            "kb-stat-row",
            variant === "dark" && "kb-stat-row--dark flex-col items-baseline md:flex-row md:items-center md:px-0 md:py-[18px] px-4 py-8",
            rowClassName
          )}
        >
          <span className={cn("text-sm", variant === "dark" ? "text-text-soft" : "text-text-secondary")}>
            {stat.label}
          </span>
          <span
            className={cn(
              "shrink-0 text-xl font-bold",
              stat.highlight && variant === "dark" && "text-warning",
              variant === "dark" && !stat.highlight && "text-white"
            )}
          >
            {stat.value}
          </span>
        </div>
      ))}
    </div>
  );
}
