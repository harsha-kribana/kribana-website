"use client";

import dynamic from "next/dynamic";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Controller, useForm, type FieldErrors } from "react-hook-form";
import { cn } from "@/lib/cn";
import {
  demoFormDefaults,
  demoFormSchema,
  formatMarketRegion,
  formatMonthlyRevenue,
  MARKET_REGION_OPTIONS,
  MESSAGE_MAX_LENGTH,
  MONTHLY_REVENUE_OPTIONS,
  splitFullName,
  type DemoFormInput,
  type DemoFormValues,
} from "@/lib/demoFormSchema";
import { trackEvent } from "@/lib/amplitude";
import RevealOnScroll from "@/components/RevealOnScroll";
import { SectionContainer, SectionEyebrow, SectionShell } from "@/components/shared";

const CAL_NAMESPACE = "30min";
const CAL_LINK = "getsimplify/30min";
const SUBMIT_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbwf26ZyrQ-9e8qvu-KGza74fGUX090avchHOPr0wCHnGzeXrPaUkvZTcqPxifYmEE1a/exec";

const demoBenefits = [
  "A walkthrough of metering, wallets, invoicing and the agent using your actual pricing model",
  "A straight answer on migration effort from your current stack",
  "Time with an engineer, not just a rep — bring your hardest edge case",
  "A sandbox account to keep testing in, whether or not you buy",
];

const CalEmbed = dynamic(
  () => import("@calcom/embed-react").then((mod) => mod.default),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[600px] items-center justify-center text-sm text-text-secondary">
        Loading calendar…
      </div>
    ),
  },
);

interface FormFieldProps {
  id: keyof DemoFormInput;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}

function FormField({ id, label, error, optional, children }: FormFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="kb-form-label">
        {label}
        {optional ? (
          <span className="ml-1 normal-case tracking-normal text-text-secondary/80">(optional)</span>
        ) : (
          <span className="ml-0.5 text-primary" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <span id={errorId} className="kb-form-error" role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function SubmitSpinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

function CalBookingEmbed({ submittedValues }: { submittedValues: DemoFormValues }) {
  const { firstName, lastName } = splitFullName(submittedValues.fullName);
  const fullName = `${firstName} ${lastName}`.trim();
  const notes = [
    `Market: ${formatMarketRegion(submittedValues.market)}`,
    `Monthly billed revenue: ${formatMonthlyRevenue(submittedValues.monthlyRevenue)}`,
    submittedValues.message ? submittedValues.message : null,
  ]
    .filter(Boolean)
    .join("\n\n");

  useEffect(() => {
    let cancelled = false;

    (async function () {
      const { getCalApi } = await import("@calcom/embed-react");
      if (cancelled) return;

      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      if (cal) {
        cal("ui", {
          cssVarsPerTheme: {
            light: { "cal-brand": "#121212" },
            dark: { "cal-brand": "#121212" },
          },
          hideEventTypeDetails: false,
          layout: "month_view",
        });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <CalEmbed
      namespace={CAL_NAMESPACE}
      calLink={`${CAL_LINK}?name=${encodeURIComponent(fullName)}&email=${encodeURIComponent(submittedValues.email)}&notes=${encodeURIComponent(notes)}`}
      config={{ layout: "month_view" }}
    />
  );
}

export default function DemoForm() {
  const [submittedValues, setSubmittedValues] = useState<DemoFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    watch,
    setFocus,
    formState: { errors, isSubmitting, isSubmitSuccessful, touchedFields },
  } = useForm<DemoFormInput>({
    resolver: zodResolver(demoFormSchema),
    defaultValues: demoFormDefaults,
    mode: "onTouched",
    reValidateMode: "onChange",
  });

  const messageValue = watch("message");
  const messageLength = messageValue?.length ?? 0;
  const messageNearLimit = messageLength > MESSAGE_MAX_LENGTH * 0.9;

  const fieldClassName = (field: keyof DemoFormInput, isTouched?: boolean) =>
    cn(
      "kb-form-input",
      errors[field] && "kb-form-input--error",
      isTouched && !errors[field] && "border-primary/40",
    );

  const onInvalid = (formErrors: FieldErrors<DemoFormInput>) => {
    const firstErrorField = Object.keys(formErrors)[0] as keyof DemoFormInput | undefined;

    if (firstErrorField) {
      setFocus(firstErrorField);
    }
  };

  const onSubmit = async (values: DemoFormInput) => {
    setSubmitError(null);
    const parsed = demoFormSchema.parse(values);

    try {
      await fetch(SUBMIT_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(parsed),
      });
      setSubmittedValues(parsed);
      trackEvent("Demo Form Submitted", {
        company: parsed.company,
        market: parsed.market,
        monthly_revenue: parsed.monthlyRevenue,
        has_message: parsed.message.length > 0,
      });
    } catch (error) {
      console.error("Failed to save form data:", error);
      setSubmitError("Something went wrong. Please try again.");
    }
  };

  if (isSubmitSuccessful && submittedValues) {
    const { firstName } = splitFullName(submittedValues.fullName);

    return (
      <SectionShell variant="soft" padding="standard" className="min-h-[80vh] border-b border-border">
        <SectionContainer className="flex flex-col items-center gap-7">
          <RevealOnScroll className="mb-8 text-center" priority>
            <SectionEyebrow className="mb-4">Next step</SectionEyebrow>
            <h2 className="m-0 max-w-[1100px] text-center font-black uppercase text-ink kb-heading-hero">
              Choose a time to chat.
            </h2>
            <p className="mt-4 text-[17px] text-text-secondary kb-body">
              Thanks, {firstName}. Pick a time below and we&apos;ll send a calendar invite to{" "}
              <span className="font-medium text-ink">{submittedValues.email}</span>.
            </p>
          </RevealOnScroll>
          <RevealOnScroll className="w-full max-w-5xl overflow-hidden rounded-xl border border-border bg-white p-2 shadow-md sm:p-4">
            <div className="min-h-[600px] w-full overflow-hidden rounded-lg bg-white">
              <CalBookingEmbed submittedValues={submittedValues} />
            </div>
          </RevealOnScroll>
        </SectionContainer>
      </SectionShell>
    );
  }

  return (
    <SectionShell variant="white" padding="hero" className="border-b border-border md:pb-24">
      <SectionContainer className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col items-start gap-6">
          <RevealOnScroll priority>
            <SectionEyebrow>Book a demo</SectionEyebrow>
          </RevealOnScroll>

          <RevealOnScroll delay={80} priority>
            <h1 className="m-0 font-black uppercase text-ink kb-heading-hero">
              See your pricing run itself.
            </h1>
          </RevealOnScroll>

          <RevealOnScroll delay={160} priority>
            <p className="m-0 max-w-[540px] text-lg text-text-secondary text-pretty kb-body">
              30 minutes with a solutions engineer, walked through metering, wallets, invoicing and the
              agent — using a pricing model shaped like yours.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={240}>
            <ul className="mt-2 flex flex-col gap-5 md:mt-4">
              {demoBenefits.map((benefit) => (
                <li key={benefit} className="flex gap-3.5">
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-sm bg-warning text-ink">
                    <CheckIcon />
                  </span>
                  <span className="text-[15px] leading-relaxed text-text-secondary">{benefit}</span>
                </li>
              ))}
            </ul>
          </RevealOnScroll>
        </div>

        <RevealOnScroll
          delay={100}
          className="rounded-xl border border-border bg-surface-soft p-6 shadow-sm sm:p-8"
        >
          <form
            noValidate
            className="flex flex-col gap-5"
            onSubmit={handleSubmit(onSubmit, onInvalid)}
          >
            <Controller
              name="fullName"
              control={control}
              render={({ field }) => (
                <FormField id="fullName" label="Full name" error={errors.fullName?.message}>
                  <input
                    {...field}
                    type="text"
                    id="fullName"
                    autoComplete="name"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    className={fieldClassName("fullName", touchedFields.fullName)}
                    placeholder="Jordan Lee"
                  />
                </FormField>
              )}
            />

            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <FormField id="email" label="Work email" error={errors.email?.message}>
                  <input
                    {...field}
                    type="email"
                    id="email"
                    autoComplete="email"
                    inputMode="email"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={fieldClassName("email", touchedFields.email)}
                    placeholder="jordan@company.com"
                  />
                </FormField>
              )}
            />

            <Controller
              name="company"
              control={control}
              render={({ field }) => (
                <FormField id="company" label="Company" error={errors.company?.message}>
                  <input
                    {...field}
                    type="text"
                    id="company"
                    autoComplete="organization"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={errors.company ? "company-error" : undefined}
                    className={fieldClassName("company", touchedFields.company)}
                    placeholder="Acme Labs"
                  />
                </FormField>
              )}
            />

            <Controller
              name="market"
              control={control}
              render={({ field }) => (
                <FormField
                  id="market"
                  label="Which market do you serve?"
                  error={errors.market?.message}
                >
                  <select
                    {...field}
                    id="market"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.market)}
                    aria-describedby={errors.market ? "market-error" : undefined}
                    className={cn(fieldClassName("market", touchedFields.market), "appearance-none")}
                  >
                    <option value="" disabled>
                      Select a region
                    </option>
                    {MARKET_REGION_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </FormField>
              )}
            />

            <Controller
              name="monthlyRevenue"
              control={control}
              render={({ field }) => (
                <FormField
                  id="monthlyRevenue"
                  label="Monthly billed revenue"
                  error={errors.monthlyRevenue?.message}
                >
                  <select
                    {...field}
                    id="monthlyRevenue"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.monthlyRevenue)}
                    aria-describedby={errors.monthlyRevenue ? "monthlyRevenue-error" : undefined}
                    className={cn(fieldClassName("monthlyRevenue", touchedFields.monthlyRevenue), "appearance-none")}
                  >
                    {MONTHLY_REVENUE_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </FormField>
              )}
            />

            <Controller
              name="message"
              control={control}
              render={({ field }) => (
                <FormField
                  id="message"
                  label="What are you looking to solve?"
                  optional
                  error={errors.message?.message}
                >
                  <textarea
                    {...field}
                    id="message"
                    rows={4}
                    maxLength={MESSAGE_MAX_LENGTH}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-meta message-error" : "message-meta"}
                    className={cn(fieldClassName("message", touchedFields.message), "resize-none")}
                    placeholder="e.g. moving off a spreadsheet, adding usage tiers, recovering failed payments..."
                  />
                  {messageLength > 0 ? (
                    <div
                      id="message-meta"
                      className={cn(
                        "flex justify-end text-xs tabular-nums",
                        messageNearLimit ? "text-brand-rust" : "text-text-secondary",
                      )}
                    >
                      {messageLength}/{MESSAGE_MAX_LENGTH}
                    </div>
                  ) : null}
                </FormField>
              )}
            />

            {submitError ? (
              <div
                role="alert"
                className="rounded-lg border border-error/40 bg-error/10 px-4 py-3 text-center text-sm text-ink"
              >
                {submitError}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="kb-btn-primary mt-2 w-full gap-2 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <SubmitSpinner />
                  Submitting...
                </>
              ) : (
                <>
                  Choose a time <span aria-hidden="true">→</span>
                </>
              )}
            </button>
          </form>
        </RevealOnScroll>
      </SectionContainer>
    </SectionShell>
  );
}
