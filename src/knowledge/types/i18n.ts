/**
 * Localized text wrapper. Default locale is English (`en`).
 * Renderers resolve via `resolveText()` — nodes stay locale-agnostic at the type level.
 */
export type LocalizedText = {
  default: string;
  locales?: Partial<Record<string, string>>;
};

export type LocaleCode = "en" | "hi" | "ja" | "de";

export function resolveText(text: LocalizedText | string, locale: LocaleCode = "en"): string {
  if (typeof text === "string") return text;
  if (locale === "en") return text.default;
  return text.locales?.[locale] ?? text.default;
}
