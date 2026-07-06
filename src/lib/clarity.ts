"use client";

import { hasAnalyticsConsent } from "@/lib/cookieConsent";

export const CLARITY_PROJECT_ID = "xhqyx83meb";

declare global {
  interface Window {
    clarity?: {
      (...args: unknown[]): void;
      q?: unknown[][];
    };
  }
}

let initialized = false;

export function initClarity(): void {
  if (
    process.env.NODE_ENV !== "production" ||
    initialized ||
    typeof window === "undefined" ||
    !hasAnalyticsConsent()
  ) {
    return;
  }

  (function (c: Window, l: Document, r: string, i: string) {
    const win = c as Window & { clarity?: { (...args: unknown[]): void; q?: unknown[][] } };
    win.clarity =
      win.clarity ||
      function (...args: unknown[]) {
        (win.clarity!.q = win.clarity!.q || []).push(args);
      };
    const t = l.createElement(r) as HTMLScriptElement;
    t.async = true;
    t.src = "https://www.clarity.ms/tag/" + i;
    const y = l.getElementsByTagName(r)[0];
    y?.parentNode?.insertBefore(t, y);
  })(window, document, "script", CLARITY_PROJECT_ID);

  initialized = true;
}
