#!/usr/bin/env node
/**
 * Runs Lighthouse across all site pages on mobile + desktop presets.
 * Usage: node scripts/lighthouse-audit.mjs [baseUrl]
 */
import fs from "node:fs";
import path from "node:path";
import { launch } from "chrome-launcher";
import lighthouse from "lighthouse";

const BASE_URL = process.argv[2] ?? "http://localhost:3000";

const PAGES = [
  "/",
  "/platform",
  "/agent",
  "/pricing",
  "/docs",
  "/docs/guide/quickstart",
  "/company",
  "/about",
  "/demo",
];

const FORM_FACTORS = [
  { name: "mobile", preset: undefined },
  { name: "desktop", preset: "desktop" },
];

const CATEGORIES = [
  "performance",
  "accessibility",
  "best-practices",
  "seo",
];

function slugify(route, formFactor) {
  const page = route === "/" ? "home" : route.replace(/\//g, "-").replace(/^-/, "");
  return `${page}--${formFactor}`;
}

async function runAudit(url, formFactor, chrome) {
  const flags = {
    logLevel: "error",
    output: "json",
    onlyCategories: CATEGORIES,
    port: chrome.port,
  };
  if (formFactor.preset) {
    flags.preset = formFactor.preset;
  }

  const result = await lighthouse(url, flags);
  return result.lhr;
}

function extractScores(lhr) {
  const scores = {};
  for (const cat of CATEGORIES) {
    scores[cat] = Math.round((lhr.categories[cat]?.score ?? 0) * 100);
  }
  return scores;
}

function extractIssues(lhr) {
  const issues = { failedAudits: [], opportunities: [], diagnostics: [] };

  for (const audit of Object.values(lhr.audits)) {
    if (!audit.scoreDisplayMode || audit.scoreDisplayMode === "notApplicable") continue;
    if (audit.score === null || audit.score === undefined) continue;

    const entry = {
      id: audit.id,
      title: audit.title,
      score: audit.score,
      displayValue: audit.displayValue ?? "",
      description: audit.description?.replace(/\[.*?\]\(.*?\)/g, "").trim() ?? "",
    };

    if (audit.score < 1 && audit.scoreDisplayMode !== "informative") {
      if (audit.details?.type === "opportunity") {
        issues.opportunities.push(entry);
      } else if (audit.score === 0 || audit.score < 0.9) {
        issues.failedAudits.push(entry);
      }
    }

    if (audit.details?.type === "debugdata" || audit.scoreDisplayMode === "informative") {
      if (audit.score !== null && audit.score < 1) {
        issues.diagnostics.push(entry);
      }
    }
  }

  return issues;
}

async function main() {
  const outDir = path.join(process.cwd(), "lighthouse-reports");
  fs.mkdirSync(outDir, { recursive: true });

  const chrome = await launch({
    chromeFlags: ["--headless", "--no-sandbox", "--disable-gpu"],
  });

  const summary = [];

  try {
    for (const route of PAGES) {
      const url = `${BASE_URL}${route}`;

      for (const formFactor of FORM_FACTORS) {
        const label = `${route || "/"} (${formFactor.name})`;
        process.stdout.write(`Auditing ${label}… `);

        try {
          const lhr = await runAudit(url, formFactor, chrome);
          const scores = extractScores(lhr);
          const issues = extractIssues(lhr);

          const slug = slugify(route, formFactor.name);
          const jsonPath = path.join(outDir, `${slug}.json`);
          fs.writeFileSync(jsonPath, JSON.stringify(lhr, null, 2));

          summary.push({
            route,
            formFactor: formFactor.name,
            url,
            scores,
            coreWebVitals: {
              lcp: lhr.audits["largest-contentful-paint"]?.displayValue ?? "N/A",
              cls: lhr.audits["cumulative-layout-shift"]?.displayValue ?? "N/A",
              tbt: lhr.audits["total-blocking-time"]?.displayValue ?? "N/A",
              fcp: lhr.audits["first-contentful-paint"]?.displayValue ?? "N/A",
              si: lhr.audits["speed-index"]?.displayValue ?? "N/A",
            },
            topFailures: issues.failedAudits
              .sort((a, b) => a.score - b.score)
              .slice(0, 8),
            topOpportunities: issues.opportunities
              .slice(0, 5)
              .map((o) => ({ title: o.title, savings: o.displayValue })),
          });

          const avg = Math.round(
            Object.values(scores).reduce((a, b) => a + b, 0) / CATEGORIES.length
          );
          process.stdout.write(
            `perf ${scores.performance} | a11y ${scores.accessibility} | bp ${scores["best-practices"]} | seo ${scores.seo} | avg ${avg}\n`
          );
        } catch (err) {
          process.stdout.write(`FAILED: ${err.message}\n`);
          summary.push({ route, formFactor: formFactor.name, url, error: err.message });
        }
      }
    }
  } finally {
    await chrome.kill();
  }

  const summaryPath = path.join(outDir, "summary.json");
  fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2));

  // Print markdown summary table
  console.log("\n## Lighthouse Summary\n");
  console.log("| Page | Device | Perf | A11y | Best Practices | SEO | LCP | CLS |");
  console.log("|------|--------|------|------|----------------|-----|-----|-----|");

  for (const row of summary) {
    if (row.error) {
      console.log(`| ${row.route || "/"} | ${row.formFactor} | ERROR | | | | | |`);
      continue;
    }
    const s = row.scores;
    const cv = row.coreWebVitals;
    console.log(
      `| ${row.route || "/"} | ${row.formFactor} | ${s.performance} | ${s.accessibility} | ${s["best-practices"]} | ${s.seo} | ${cv.lcp} | ${cv.cls} |`
    );
  }

  console.log(`\nFull reports saved to ${outDir}/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
