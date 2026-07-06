"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";

function LenisLifecycle() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const onPageHide = (event: PageTransitionEvent) => {
      if (event.persisted) {
        lenis.destroy();
      }
    };

    window.addEventListener("pagehide", onPageHide);
    return () => window.removeEventListener("pagehide", onPageHide);
  }, [lenis]);

  return null;
}

function ScrollToTopOnRouteChange() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
      return;
    }

    window.scrollTo(0, 0);
  }, [pathname, lenis]);

  return null;
}

export default function LenisProvider({ children }: { children: ReactNode }) {
  const [smoothScrollEnabled, setSmoothScrollEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setSmoothScrollEnabled(!media.matches);

    const onChange = () => setSmoothScrollEnabled(!media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  if (!smoothScrollEnabled) {
    return (
      <>
        <ScrollToTopOnRouteChange />
        {children}
      </>
    );
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        allowNestedScroll: true,
      }}
    >
      <LenisLifecycle />
      <ScrollToTopOnRouteChange />
      {children}
    </ReactLenis>
  );
}
