"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/lib/cn";
import SectionEyebrow from "./SectionEyebrow";

export interface UseCase {
  title: string;
  description: string;
}

const compactLayoutQuery = "(max-width: 1023px)";
const TAP_MOVE_THRESHOLD = 10;

function isCompactLayout() {
  return typeof window !== "undefined" && window.matchMedia(compactLayoutQuery).matches;
}

export default function UseCaseCard({ useCase }: { useCase: UseCase }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const pointerStart = useRef<{ x: number; y: number; id: number } | null>(null);
  const pointerMoved = useRef(false);
  const handledByPointer = useRef(false);

  useEffect(() => {
    const media = window.matchMedia(compactLayoutQuery);
    const update = () => setIsCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const toggleExpanded = () => {
    if (!isCompactLayout()) return;
    setIsExpanded((expanded) => !expanded);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!isCompactLayout()) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleExpanded();
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!isCompactLayout()) return;
    pointerStart.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    pointerMoved.current = false;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!pointerStart.current || event.pointerId !== pointerStart.current.id) return;

    const dx = Math.abs(event.clientX - pointerStart.current.x);
    const dy = Math.abs(event.clientY - pointerStart.current.y);
    if (dx > TAP_MOVE_THRESHOLD || dy > TAP_MOVE_THRESHOLD) {
      pointerMoved.current = true;
    }
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!pointerStart.current || event.pointerId !== pointerStart.current.id) return;

    const dx = Math.abs(event.clientX - pointerStart.current.x);
    const dy = Math.abs(event.clientY - pointerStart.current.y);
    const moved = pointerMoved.current || dx > TAP_MOVE_THRESHOLD || dy > TAP_MOVE_THRESHOLD;

    pointerStart.current = null;
    pointerMoved.current = false;

    if (!isCompactLayout() || moved) return;

    event.preventDefault();
    handledByPointer.current = true;
    window.setTimeout(() => {
      handledByPointer.current = false;
    }, 400);
    setIsExpanded((expanded) => !expanded);
  };

  const handleClick = () => {
    if (handledByPointer.current || !isCompactLayout()) return;
    setIsExpanded((expanded) => !expanded);
  };

  const resetPointer = () => {
    pointerStart.current = null;
    pointerMoved.current = false;
  };

  return (
    <div
      role={isCompact ? "button" : undefined}
      tabIndex={isCompact ? 0 : undefined}
      aria-expanded={isCompact ? isExpanded : undefined}
      aria-label={isCompact ? `${useCase.title} use case` : undefined}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={resetPointer}
      className={cn(
        "group flex min-h-[280px] w-[85vw] shrink-0 snap-start flex-col rounded-lg bg-surface-soft p-5 transition-all duration-300 sm:w-80 md:w-96 md:p-8",
        "select-none touch-manipulation lg:min-h-[460px] lg:select-auto lg:hover:bg-surface",
        isCompact && "cursor-pointer",
        isCompact && isExpanded && "bg-surface",
      )}
    >
      <SectionEyebrow variant="wide">Use case</SectionEyebrow>
      <h3 className="mt-6 text-2xl font-extrabold kb-heading-tight md:text-[42px] md:tracking-[-0.015em]">
        {useCase.title}
      </h3>

      <p
        className={cn(
          "m-0 mt-5 text-base text-text-secondary text-pretty kb-body-loose lg:hidden",
          isExpanded ? "block" : "hidden",
        )}
      >
        {useCase.description}
      </p>

      <div className="mt-5 hidden lg:grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-in-out group-hover:grid-rows-[1fr]">
        <div className="min-h-0 overflow-hidden">
          <p className="m-0 text-[15px] text-text-secondary text-pretty opacity-0 transition-opacity delay-100 duration-300 kb-body-loose group-hover:opacity-100">
            {useCase.description}
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className={cn(
          "kb-expand-btn pointer-events-none lg:hidden",
          isExpanded ? "bg-ink text-white" : "bg-white text-ink",
        )}
      >
        <span className={isExpanded ? "hidden" : "block"}>+</span>
        <span className={isExpanded ? "block" : "hidden"}>−</span>
      </div>

      <div
        aria-hidden="true"
        className="mt-auto hidden h-13 w-13 shrink-0 items-center justify-center rounded-full bg-white text-2xl text-ink transition-all duration-300 lg:flex group-hover:bg-ink group-hover:text-white"
      >
        <span className="block group-hover:hidden">+</span>
        <span className="hidden group-hover:block">−</span>
      </div>
    </div>
  );
}
