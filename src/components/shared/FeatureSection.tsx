import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import FeatureCopy from "./FeatureCopy";
import MockupShell from "./MockupShell";

type MockupShadow = "primary" | "purple" | "green" | "rust" | "warning" | "float";

const layoutBaseClassName = "flex w-full flex-col items-center gap-x-20 gap-y-10 lg:flex-row";
const columnFlexClassName = "box-border w-full min-w-0 flex-1";
const copyFlexClassName = cn(columnFlexClassName, "flex flex-col items-start gap-5");
const mockupFlexClassName = columnFlexClassName;
const shellPaddingClassName = "!p-[clamp(20px,4vw,56px)]";

interface FeatureSectionProps {
  id?: string;
  reverse?: boolean;
  badge: string;
  badgeClassName: string;
  shellClassName: string;
  mockupShadow: MockupShadow;
  mockupMaxWidth?: string;
  mockupCard?: boolean;
  title: ReactNode;
  description: ReactNode;
  secondaryDescription?: ReactNode;
  tags?: string[];
  tagClassName?: string;
  cta?: { label: string; href: string };
  copyRevealDelay?: number;
  mockupRevealDelay?: number;
  layoutClassName?: string;
  mockupClassName?: string;
  copyClassName?: string;
  children: ReactNode;
}

export default function FeatureSection({
  id,
  reverse = false,
  badge,
  badgeClassName,
  shellClassName,
  mockupShadow,
  mockupMaxWidth,
  mockupCard = true,
  title,
  description,
  secondaryDescription,
  tags,
  tagClassName,
  cta,
  copyRevealDelay = 0,
  mockupRevealDelay = 0.12,
  layoutClassName,
  mockupClassName,
  copyClassName,
  children,
}: FeatureSectionProps) {
  const containerClassName = cn(
    layoutClassName ?? (reverse ? `${layoutBaseClassName} lg:flex-wrap-reverse` : `${layoutBaseClassName} lg:flex-wrap`),
  );
  const mockupReverseClassName = cn("order-2 lg:order-1", mockupFlexClassName, mockupClassName);
  const mockupClassNameDefault = cn(mockupFlexClassName, mockupClassName);
  const copyReverseClassName = cn("order-1 lg:order-2", copyFlexClassName, copyClassName);
  const copyClassNameDefault = cn(copyFlexClassName, copyClassName);

  return (
    <section id={id} className="kb-section kb-section--white kb-section--feature">
      <div className={cn("kb-container", containerClassName)}>
        {reverse ? (
          <>
            <MockupShell
              className={cn(shellClassName, shellPaddingClassName, mockupReverseClassName)}
              shadow={mockupShadow}
              maxWidth={mockupMaxWidth}
              revealDelay={mockupRevealDelay}
              card={mockupCard}
            >
              {children}
            </MockupShell>
            <FeatureCopy
              badge={badge}
              badgeClassName={badgeClassName}
              title={title}
              description={description}
              secondaryDescription={secondaryDescription}
              tags={tags}
              tagClassName={tagClassName}
              cta={cta}
              revealDelay={copyRevealDelay}
              className={copyReverseClassName}
            />
          </>
        ) : (
          <>
            <FeatureCopy
              badge={badge}
              badgeClassName={badgeClassName}
              title={title}
              description={description}
              secondaryDescription={secondaryDescription}
              tags={tags}
              tagClassName={tagClassName}
              cta={cta}
              revealDelay={copyRevealDelay}
              className={copyClassNameDefault}
            />
            <MockupShell
              className={cn(shellClassName, shellPaddingClassName, mockupClassNameDefault)}
              shadow={mockupShadow}
              maxWidth={mockupMaxWidth}
              revealDelay={mockupRevealDelay}
              card={mockupCard}
            >
              {children}
            </MockupShell>
          </>
        )}
      </div>
    </section>
  );
}
