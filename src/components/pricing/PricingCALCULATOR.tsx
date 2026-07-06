"use client";

import { useState } from "react";
import { SectionContainer, SectionEyebrow, SectionShell } from "@/components/shared";
import { getPricingPlanForVolume } from "@/data/pricingTiers";

export default function PricingCALCULATOR() {
  const [volume, setVolume] = useState(250000);

  const { plan, rate, fee, note } = getPricingPlanForVolume(volume);

  const formatCurrency = (val: number) => {
    if (val >= 1000000) {
      return `$${(val / 1000000).toFixed(val % 1000000 === 0 ? 0 : 1)}M`;
    }
    if (val >= 1000) {
      return `$${Math.round(val / 1000)}k`;
    }
    return `$${val}`;
  };

  const percentage = ((volume - 10000) / (5000000 - 10000)) * 100;

  return (
    <SectionShell id="calculator" variant="dark" padding="standard">
      <SectionContainer className="grid grid-cols-1 items-center gap-[clamp(32px,6vw,80px)] lg:grid-cols-[minmax(260px,400px)_1fr]">
        <div className="flex flex-col gap-5">
          <SectionEyebrow variant="on-dark">Estimate</SectionEyebrow>
          <h2 className="m-0 font-bold text-white kb-heading-section">
            The more you bill, <span className="text-warning">the less we take.</span>
          </h2>
          <p className="m-0 text-base text-text-soft text-pretty kb-body">
            Drag to your monthly billed volume. The rate steps down automatically as you grow — no renegotiation,
            no tier upgrade calls.
          </p>
        </div>
        <div className="flex flex-col gap-8 rounded-lg border border-dark-border bg-dark-soft p-[clamp(20px,4vw,40px)]">
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-baseline">
            <label htmlFor="pricing-volume" className="text-sm text-on-dark-muted">
              Monthly billed revenue
            </label>
            <span className="text-3xl font-extrabold tracking-[-0.01em] text-white kb-stat md:text-[34px]" aria-live="polite">
              {formatCurrency(volume)}
            </span>
          </div>
          <input
            id="pricing-volume"
            type="range"
            className="kb-range w-full"
            min="10000"
            max="5000000"
            step="10000"
            value={volume}
            aria-valuemin={10000}
            aria-valuemax={5000000}
            aria-valuenow={volume}
            aria-valuetext={formatCurrency(volume)}
            onChange={(e) => setVolume(Number(e.target.value))}
            style={
              {
                background: `linear-gradient(to right, var(--color-warning) ${percentage}%, #3C3C3C ${percentage}%)`,
                "--thumb-color": "var(--color-warning)",
              } as React.CSSProperties
            }
          />
          <div className="flex justify-between text-xs text-on-dark-muted">
            <span>$10k</span>
            <span>$1M</span>
            <span>$2.5M</span>
            <span>$5M</span>
          </div>
          <div className="grid grid-cols-1 gap-6 border-t border-dark-border pt-7 sm:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs text-on-dark-muted">Your plan</span>
              <span className="text-2xl font-bold text-surface-soft">{plan}</span>
            </div>
            <div className="flex flex-col gap-1.5 sm:border-l sm:border-dark-border sm:pl-6">
              <span className="text-xs text-on-dark-muted">Effective rate</span>
              <span className="text-2xl font-bold text-warning kb-stat">
                {rate === 0 ? "0%" : `${(rate * 100).toFixed(1)}%`}
              </span>
            </div>
            <div className="flex flex-col gap-1.5 sm:border-l sm:border-dark-border sm:pl-6">
              <span className="text-xs text-on-dark-muted">Monthly fee</span>
              <span className="text-2xl font-bold text-surface-soft kb-stat">
                ${Math.round(fee).toLocaleString("en-US")}
              </span>
            </div>
          </div>
          <span className="text-xs text-on-dark-muted kb-body">{note}</span>
        </div>
      </SectionContainer>
    </SectionShell>
  );
}
