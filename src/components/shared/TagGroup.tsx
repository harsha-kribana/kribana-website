import { cn } from "@/lib/cn";

interface TagChipProps {
  label: string;
  colorClassName: string;
  showDot?: boolean;
}

export function TagChip({ label, colorClassName, showDot = true }: TagChipProps) {
  return (
    <span className={cn("kb-tag-chip", colorClassName)}>
      {showDot ? <span className="kb-tag-dot" /> : null}
      {label}
    </span>
  );
}

interface TagGroupProps {
  title: string;
  colorClassName: string;
  tags: string[];
  revealDelay?: number;
  className?: string;
}

export default function TagGroup({
  title,
  colorClassName,
  tags,
  revealDelay = 0,
  className,
}: TagGroupProps) {
  return (
    <div data-reveal={revealDelay} className={cn("flex flex-col gap-3.5", className)}>
      <span className="border-b border-border pb-3 text-sm font-semibold">{title}</span>
      <div className="kb-tag-wrap">
        {tags.map((tag) => (
          <TagChip key={tag} label={tag} colorClassName={colorClassName} />
        ))}
      </div>
    </div>
  );
}
