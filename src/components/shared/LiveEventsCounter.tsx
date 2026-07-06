"use client";

import { useEffect, useRef, useState } from "react";

const SEED = 422751;
const TICK_INTERVAL = 2400;
const COUNT_UP_DURATION = 1800;

export default function LiveEventsCounter() {
  const [count, setCount] = useState(0);
  const [live, setLive] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasStarted.current) return;
        hasStarted.current = true;
        observer.unobserve(element);

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reducedMotion) {
          setCount(SEED);
          return;
        }

        const startTime = performance.now();

        const tickUp = (currentTime: number) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(1, elapsed / COUNT_UP_DURATION);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(SEED * eased));

          if (progress < 1) {
            requestAnimationFrame(tickUp);
          } else {
            setLive(true);
          }
        };

        requestAnimationFrame(tickUp);
      },
      { threshold: 0.3 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!live) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = setInterval(() => {
      setCount((prev) => prev + 400 + Math.floor(Math.random() * 2200));
    }, TICK_INTERVAL);

    return () => clearInterval(interval);
  }, [live]);

  return (
    <span ref={ref}>
      {count.toLocaleString("en-US")} events in the last hour
    </span>
  );
}
