"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SnapCarouselProps {
  children: ReactNode;
  className?: string;
  trackClassName?: string;
  flush?: boolean;
  wide?: boolean;
  revealDelay?: number;
  lenisPrevent?: boolean;
}

function useEqualSnapCardHeights(trackRef: React.RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const syncHeights = () => {
      const cards = Array.from(
        track.querySelectorAll<HTMLElement>(":scope > .kb-snap-card")
      );
      if (!cards.length) return;

      cards.forEach((card) => {
        card.style.minHeight = "";
      });

      const maxHeight = Math.max(...cards.map((card) => card.offsetHeight), 0);
      if (maxHeight === 0) return;

      const height = `${maxHeight}px`;
      cards.forEach((card) => {
        card.style.minHeight = height;
      });
    };

    syncHeights();

    const observer = new ResizeObserver(syncHeights);
    observer.observe(track);
    track.querySelectorAll(".kb-snap-card").forEach((card) => observer.observe(card));

    window.addEventListener("resize", syncHeights);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncHeights);
    };
  });
}

export default function SnapCarousel({
  children,
  className,
  trackClassName,
  flush = false,
  wide = false,
  revealDelay,
  lenisPrevent = false,
}: SnapCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  useEqualSnapCardHeights(trackRef);

  return (
    <div
      data-reveal={revealDelay}
      data-lenis-prevent={lenisPrevent ? true : undefined}
      className={cn(
        "kb-snap-scroll",
        wide && "kb-snap-scroll--wide",
        flush && "lg:overflow-hidden lg:rounded-lg",
        className
      )}
    >
      <div
        ref={trackRef}
        className={cn("kb-snap-track", flush && "kb-snap-track--flush", trackClassName)}
      >
        {children}
      </div>
    </div>
  );
}

export function SnapCarouselCard({
  children,
  className,
  revealDelay,
}: {
  children: ReactNode;
  className?: string;
  revealDelay?: number;
}) {
  return (
    <div data-reveal={revealDelay} className={cn("kb-snap-card", className)}>
      {children}
    </div>
  );
}
