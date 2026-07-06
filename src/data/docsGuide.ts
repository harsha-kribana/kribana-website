export type DocSection = {
  heading: string;
  body: string;
  code?: string;
  note?: string;
};

export type DocEntry = {
  id: string;
  group: string;
  label: string;
  mins: string;
  title: string;
  intro: string;
  sections: DocSection[];
};

const embedTag = `<script src="https://js.kribana.com/portal.js"></script>\n<kribana-portal customer-token="{token}"></kribana-portal>`;

export const docsGuide: DocEntry[] = [
  {
    id: "quickstart",
    group: "Getting started",
    label: "Quickstart",
    mins: "5 min",
    title: "Quickstart",
    intro:
      "The entire integration is one event stream. Send Kribana what your product does; everything else — pricing, invoices, wallets, the portal — is configured in the dashboard, not coded.",
    sections: [
      {
        heading: "1 · Get your API key",
        body: "Create a workspace and copy your secret key from Dashboard → Developers → API keys. Test-mode keys are prefixed kb_test_ and bill nothing.",
      },
      {
        heading: "2 · Send your first event",
        body: "One POST per usage moment. Events appear in the dashboard's live feed within a second, aggregated per customer.",
        code: `curl https://api.kribana.com/v1/events \\
  -H "Authorization: Bearer $KRIBANA_KEY" \\
  -d '{
    "customer": "acme_labs",
    "event": "gpt4o.completion_tokens",
    "quantity": 48120,
    "idempotency_key": "evt_8842"
  }'`,
        note: "Unknown event names are accepted and flagged — you can wire pricing to them later without losing history.",
      },
      {
        heading: "3 · That's the integration",
        body: "Everything from here on happens in the dashboard: attach prices to events, create plans, brand the portal, connect a processor. Your GTM team takes it from this point without another deploy.",
      },
    ],
  },
  {
    id: "auth",
    group: "Getting started",
    label: "Authentication",
    mins: "3 min",
    title: "Authentication",
    intro:
      "Every API request carries a bearer token. Keys are scoped per environment and rotate without downtime.",
    sections: [
      {
        heading: "Bearer tokens",
        body: "Pass your key in the Authorization header on every request.",
        code: `Authorization: Bearer kb_live_51Hxxxxxxxx`,
      },
      {
        heading: "Environments",
        body: "kb_test_ keys write to a sandboxed ledger with fake payments — safe for CI. kb_live_ keys bill real money. Test and live data never mix.",
      },
      {
        heading: "Rotation & scoping",
        body: "Generate a second key, deploy it, then revoke the first — both stay valid during the overlap. Keys can be restricted to event ingestion only, so the credential in your product's hot path can't read customer data.",
      },
    ],
  },
  {
    id: "events",
    group: "Metering",
    label: "Usage events",
    mins: "8 min",
    title: "Usage events",
    intro:
      "Events are the only thing your code sends. Tokens, API calls, compute seconds, seats — one shape for all of them, aggregated in real time.",
    sections: [
      {
        heading: "The event shape",
        body: "customer, event, quantity, and an idempotency_key. Optional metadata (model, region, feature) becomes filterable dimensions in pricing and dashboards.",
        code: `{
  "customer": "acme_labs",
  "event": "agent.run_seconds",
  "quantity": 9860,
  "metadata": { "model": "opus", "region": "eu" },
  "idempotency_key": "run_5521"
}`,
      },
      {
        heading: "Delivery guarantees",
        body: "Ingestion is at-least-once; the idempotency key makes it exactly-once in the ledger. Late events (up to 72h) are folded into the correct billing period automatically.",
      },
      {
        heading: "Batching & SDKs",
        body: "Send up to 1,000 events per request, or let the SDKs buffer and flush for you.",
        code: `import { Kribana } from 'kribana';

const kb = new Kribana(process.env.KRIBANA_KEY);
kb.track('acme_labs', 'gpt4o.completion_tokens', 48120);`,
        note: "Node, Python, Go and Ruby SDKs share the same three-line surface.",
      },
    ],
  },
  {
    id: "pricing",
    group: "Pricing",
    label: "Plans & models",
    mins: "10 min",
    title: "Plans & pricing models",
    intro:
      "Pricing is composed in the dashboard — no code. Subscriptions, per-seat, tiered, usage, credits, hybrid and enterprise commits, mixable per plan, region and currency.",
    sections: [
      {
        heading: "Attach prices to events",
        body: "Pick an event, set a rate — per unit, per 1K, tiered by volume. A price change is a publish, not a deploy: it takes effect for the next billing moment, with full version history.",
      },
      {
        heading: "Experiments",
        body: "Run a price variant on a cohort — new signups, one region, a percentage of traffic. Kribana tracks revenue per variant so you promote winners with one click.",
      },
      {
        heading: "Regions & currencies",
        body: "Duplicate a plan into a new market with local currency and tax treatment. Customers see local prices; you see one consolidated ledger.",
      },
      {
        heading: "For engineers",
        body: "Everything GTM does in the dashboard exists as API objects underneath — plans, prices, experiments — so you can manage pricing as code if that's your culture.",
        code: `GET /v1/plans/pro_2026
→ { "prices": [...], "version": 14, "published_at": ... }`,
      },
    ],
  },
  {
    id: "wallets",
    group: "Money",
    label: "Wallets & credits",
    mins: "7 min",
    title: "Wallets & credits",
    intro:
      "Credit wallets sit between payments and usage: customers prepay, usage burns down, top-ups keep it moving.",
    sections: [
      {
        heading: "How burn-down works",
        body: "Map events to credit costs in the dashboard. Usage decrements the wallet in real time; the customer sees the same balance in their portal that you see in yours.",
      },
      {
        heading: "Top-ups",
        body: "Set thresholds per plan — at 1,000 credits, email a one-click top-up link, or auto-charge the card on file if the customer opted in. Both are portal-visible and reversible.",
      },
      {
        heading: "Grants & promos",
        body: "Issue free credits with an expiry — trials, make-goods, launch promos. Grants burn first, are tracked separately, and never show up as revenue.",
      },
    ],
  },
  {
    id: "invoices",
    group: "Money",
    label: "Invoices & payments",
    mins: "6 min",
    title: "Invoices & payments",
    intro:
      "Invoices assemble themselves from the ledger — subscriptions, usage lines, credits and taxes — and collect on the processor you choose.",
    sections: [
      {
        heading: "Processor-neutral collection",
        body: "Connect Stripe, Razorpay, Adyen or Braintree — or several, routed by region. Switching later is a config change; pricing, wallets and history stay put.",
      },
      {
        heading: "Reconciliation",
        body: "Every invoice line traces to the events behind it. Finance can drill from an invoice total to the raw usage in two clicks, and exports are audit-ready at close.",
      },
      {
        heading: "Failed payments",
        body: "Failures get a diagnosis — insufficient funds, expired card, bank block — and a matching recovery plan. See the Agent playbooks page for the automation.",
      },
    ],
  },
  {
    id: "portal",
    group: "Customers",
    label: "Portal & checkout",
    mins: "12 min",
    title: "Portal & checkout",
    intro:
      "Your customers' entire billing surface — checkout, plan changes, top-ups, payment methods, invoice history — ships finished. You brand it; nobody builds pages.",
    sections: [
      {
        heading: "Hosted or embedded",
        body: "Point billing.yourdomain.com at us for the hosted portal, or drop the embed into your app for a native feel. Same surface, same config.",
        code: embedTag,
      },
      {
        heading: "Checkout",
        body: "Plan pages and payment collection with local currencies and tax handled. A checkout link is something a salesperson generates from the dashboard, not a sprint.",
      },
      {
        heading: "Branding",
        body: "Logo, colors, tone of email copy — all dashboard settings. The portal reads your plan catalog live, so a repricing is reflected everywhere instantly.",
      },
    ],
  },
  {
    id: "entitlements",
    group: "Customers",
    label: "Entitlements",
    mins: "10 min",
    title: "Entitlements",
    intro:
      "One call answers 'can this customer do this right now?' — against plans, seats and live credit balances.",
    sections: [
      {
        heading: "The check",
        body: "Call it inline or use the edge SDK with local caching for zero added latency.",
        code: `GET /v1/entitlements/acme_labs/export.bulk
→ { "allowed": false, "reason": "requires_plan:scale" }`,
      },
      {
        heading: "No drift",
        body: "Entitlements derive from the same ledger that bills. When a wallet empties or a plan changes, access changes in the same second — there is no sync job to break.",
      },
      {
        heading: "Upgrade paths",
        body: "A blocked check can return an upgrade URL for the portal, turning a feature wall into a self-serve expansion instead of a support ticket.",
      },
    ],
  },
  {
    id: "agent",
    group: "Automation",
    label: "Agent playbooks",
    mins: "15 min",
    title: "Agent playbooks",
    intro:
      "The agent watches every account's balances, usage curves and payments, and runs the playbooks you enable — autopilot, approve-first, or alert-only.",
    sections: [
      {
        heading: "Policies",
        body: "Each playbook — top-ups, payment recovery, expansion offers, churn outreach, bill-shock alerts, commit tracking — gets its own mode. Start alert-only, graduate to autopilot as trust builds.",
      },
      {
        heading: "Audit log",
        body: "Every action records the signal that triggered it, what was done, and the money outcome. Nothing the agent does is invisible or irreversible.",
      },
      {
        heading: "Webhooks",
        body: "Subscribe your stack to agent actions and billing moments — post recoveries to Slack, open CRM tasks on expansion signals.",
        code: `POST https://yourapp.com/hooks/kribana
{ "type": "agent.payment_recovered",
  "customer": "tokenfold", "amount": 124000 }`,
      },
    ],
  },
];

export function getDoc(slug: string): DocEntry | undefined {
  return docsGuide.find((d) => d.id === slug);
}

export function getDocGroups() {
  const groups: { label: string; items: DocEntry[] }[] = [];
  for (const doc of docsGuide) {
    let group = groups.find((g) => g.label === doc.group);
    if (!group) {
      group = { label: doc.group, items: [] };
      groups.push(group);
    }
    group.items.push(doc);
  }
  return groups;
}

export function getAdjacentDocs(slug: string) {
  const idx = docsGuide.findIndex((d) => d.id === slug);
  return {
    prev: idx > 0 ? docsGuide[idx - 1] : undefined,
    next: idx >= 0 && idx < docsGuide.length - 1 ? docsGuide[idx + 1] : undefined,
  };
}
