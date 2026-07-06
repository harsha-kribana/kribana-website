import { cn } from "@/lib/cn";

interface TestimonialCardProps {
  stat: string;
  statLabel: string;
  statColorClassName: string;
  quote: string;
  initials: string;
  name: string;
  role: string;
  avatarColorClassName: string;
}

export default function TestimonialCard({
  stat,
  statLabel,
  statColorClassName,
  quote,
  initials,
  name,
  role,
  avatarColorClassName,
}: TestimonialCardProps) {
  return (
    <div className="kb-card-lift flex min-h-full flex-col justify-between gap-6 rounded-lg border border-border bg-white p-4 md:p-8">
      <div className="flex flex-col gap-1.5">
        <span className={cn("text-3xl font-extrabold leading-none tracking-[-0.015em] md:text-[44px]", statColorClassName)}>
          {stat}
        </span>
        <span className="text-xs font-semibold uppercase tracking-[0.06em] text-text-muted">
          {statLabel}
        </span>
      </div>
      <p className="m-0 flex-1 text-base font-medium md:text-[17px] kb-quote">&ldquo;{quote}&rdquo;</p>
      <div className="flex items-center gap-3">
        <span className={cn("flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold", avatarColorClassName)}>
          {initials}
        </span>
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-semibold">{name}</span>
          <span className="text-xs text-text-muted">{role}</span>
        </div>
      </div>
    </div>
  );
}
