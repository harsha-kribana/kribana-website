"use client";

import { openCookieSettings } from "@/lib/cookieConsent";

const linkClass =
  "cursor-pointer border-0 bg-transparent p-0 text-left text-xs text-text-secondary underline-offset-2 transition-colors hover:text-ink hover:underline";

export default function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className ?? linkClass}>
      Cookie settings
    </button>
  );
}
