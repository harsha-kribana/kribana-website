import { cn } from "@/lib/cn";

type DotPattern = "peach" | "pink" | "mint";

const patternClasses: Record<DotPattern, string> = {
  peach: "kb-dot-pattern-peach",
  pink: "kb-dot-pattern-pink",
  mint: "kb-dot-pattern-mint",
};

interface ProblemCardProps {
  title: string;
  description: string;
  pattern: DotPattern;
  revealDelay?: number;
}

export default function ProblemCard({
  title,
  description,
  pattern,
  revealDelay = 0,
}: ProblemCardProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-dark-border bg-dark-surface">
      <div className={cn("h-[110px] bg-dark-surface", patternClasses[pattern])} />
      <div className="flex flex-col gap-2.5 p-4 md:p-6">
        <span className="text-xl font-bold text-white">{title}</span>
        <p className="m-0 text-sm text-text-soft kb-body">{description}</p>
      </div>
    </div>
  );
}