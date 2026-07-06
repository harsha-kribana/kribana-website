import { z } from "zod";

export const MESSAGE_MAX_LENGTH = 1000;

export const MONTHLY_REVENUE_OPTIONS = [
  { value: "under-50k", label: "< $50K" },
  { value: "50k-500k", label: "$50K – $500K" },
  { value: "500k-5m", label: "$500K – $5M" },
  { value: "over-5m", label: "$5M+" },
] as const;

export const MARKET_REGION_OPTIONS = [
  { value: "us-canada", label: "US & Canada" },
  { value: "australia-new-zealand", label: "Australia & New Zealand" },
  { value: "eastern-europe", label: "Eastern Europe" },
  { value: "western-europe-uk", label: "Western Europe & UK" },
  { value: "brazil-mexico", label: "Brazil & Mexico" },
  { value: "south-asia", label: "South Asia" },
  { value: "middle-east-africa", label: "Middle East & Africa" },
] as const;

export type MonthlyRevenue = (typeof MONTHLY_REVENUE_OPTIONS)[number]["value"];
export type MarketRegion = (typeof MARKET_REGION_OPTIONS)[number]["value"];

const marketRegionValues = MARKET_REGION_OPTIONS.map((option) => option.value);

export const demoFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Full name is required.")
    .max(100, "Full name must be 100 characters or less."),
  email: z
    .string()
    .trim()
    .min(1, "Work email is required.")
    .email("Enter a valid email address."),
  company: z
    .string()
    .trim()
    .min(1, "Company is required.")
    .max(100, "Company must be 100 characters or less."),
  monthlyRevenue: z.enum(
    MONTHLY_REVENUE_OPTIONS.map((option) => option.value) as [
      MonthlyRevenue,
      ...MonthlyRevenue[],
    ],
    { message: "Select your monthly billed revenue." },
  ),
  market: z
    .string()
    .min(1, "Select the market you serve.")
    .pipe(
      z.enum(marketRegionValues as [MarketRegion, ...MarketRegion[]], {
        message: "Select the market you serve.",
      }),
    ),
  message: z
    .string()
    .trim()
    .max(MESSAGE_MAX_LENGTH, `Message must be ${MESSAGE_MAX_LENGTH} characters or less.`),
});

export type DemoFormInput = z.input<typeof demoFormSchema>;
export type DemoFormValues = z.output<typeof demoFormSchema>;

export const demoFormDefaults: DemoFormInput = {
  fullName: "",
  email: "",
  company: "",
  monthlyRevenue: "50k-500k",
  market: "",
  message: "",
};

export function splitFullName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  const firstName = parts[0] ?? "";
  const lastName = parts.slice(1).join(" ") || firstName;

  return { firstName, lastName };
}

export function formatMonthlyRevenue(value: MonthlyRevenue): string {
  return MONTHLY_REVENUE_OPTIONS.find((option) => option.value === value)?.label ?? value;
}

export function formatMarketRegion(value: MarketRegion): string {
  return MARKET_REGION_OPTIONS.find((option) => option.value === value)?.label ?? value;
}
