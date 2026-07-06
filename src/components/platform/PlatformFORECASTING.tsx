import FeatureSection from "@/components/shared/FeatureSection";

const actualHeights = ["h-[46%]", "h-[54%]", "h-[60%]", "h-[66%]"] as const;
const forecastHeights = ["h-[72%]", "h-[79%]", "h-[85%]"] as const;

export default function PlatformFORECASTING() {
  return (
    <FeatureSection
      id="forecasting"
      badge="Forecasting & sync"
      badgeClassName="bg-dark"
      shellClassName="bg-dark"
      mockupShadow="primary"
      mockupMaxWidth="max-w-[560px]"
      mockupCard={false}
      title="Numbers finance trusts"
      description="Usage revenue forecast from live consumption, not last quarter's spreadsheet. Synced to your warehouse hourly, with audit-ready exports at close."
    >
      <div className="flex w-full flex-col gap-5 rounded-lg border border-dark-border bg-dark-soft p-4 md:p-6">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <span className="text-sm font-semibold text-surface-soft">Usage revenue · forecast</span>
          <span className="text-xs text-text-muted">Q3 2026 · ±4%</span>
        </div>
        <div className="flex h-28 items-end gap-2.5 md:h-35">
          {actualHeights.map((height) => (
            <div key={height} className={`flex-1 rounded-t-sm bg-primary ${height}`} />
          ))}
          {forecastHeights.map((height) => (
            <div
              key={height}
              className={`kb-forecast-stripe box-border flex-1 rounded-t-sm border border-warning ${height}`}
            />
          ))}
        </div>
        <div className="flex flex-col gap-2 text-xs text-text-muted sm:flex-row sm:justify-between">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-primary" />
            Actual
          </span>
          <span className="flex items-center gap-2">
            <span className="box-border h-2.5 w-2.5 rounded-sm border border-warning kb-forecast-stripe-sm" />
            Forecast
          </span>
          <span>Sep projected: $612k</span>
        </div>
        <div className="flex flex-col items-start justify-between gap-2 border-t border-dark-border pt-4 text-xs text-text-muted sm:flex-row sm:items-center">
          <span>Warehouse sync · hourly</span>
          <span className="text-success">Last sync 14 min ago ✓</span>
        </div>
      </div>
    </FeatureSection>
  );
}
