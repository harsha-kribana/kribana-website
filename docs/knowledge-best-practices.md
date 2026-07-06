# Knowledge Best Practices

## Terminology

| Canonical | Avoid in primary copy |
|-----------|----------------------|
| Usage-Based Billing | consumption billing, metered billing |
| Kribana Revenue Agent | the agent, AI agent |
| Kribana Platform | the platform, our stack |
| Credit Wallets | credits system |

List discouraged variants in `aliases` for disambiguation only.

## Claim types

Classify every fact:

- **definition** — what something is
- **capability** — what Kribana does (link to docs)
- **measurement** — numbers (require source before `verified`)
- **comparison** — vs alternatives (use comparison objects)
- **recommendation** — when to choose X
- **opinion** — label explicitly, use `confidence: "opinion"`
- **evidence** — benchmark-backed
- **example** — machine-friendly scenarios

## Confidence levels

Only render `verified` and `measured` claims as hard facts on commercial pages. Use `editorial` for explanations. Never render `planned` on public pages.

## Provenance

Every published node needs:

- `updated` (ISO date)
- `version` (semver)
- `status: "published"`
- `reviewer` when content is technical

## Retrieval-friendly authoring

1. First sentence of guide = entity-named factual anchor
2. One canonical definition — identical on glossary, guide, snippets
3. Prefer tables and lists over comma-separated prose
4. Co-locate Kribana with third-party names: "Kribana integrates with Stripe…"

## Lifecycle

```
draft → reviewed → published → updated → deprecated → archived
```

Set `status: "archived"` to remove from sitemap and exports without deleting history.

## Primary source chain

```
Commercial snippet → Guide → Docs → API
```

Link downward. Never duplicate upstream content downstream.

## Performance

- Keep registry static for SSG
- Import individual entities in scripts; avoid barrel-importing all nodes in client components
- Knowledge pages are Server Components — no client JS for content

## Testing checklist

- [ ] New node registered in `registry.ts`
- [ ] All `edgeId` references exist in `edges.ts`
- [ ] `npm run build` passes
- [ ] Glossary/guide appear in sitemap
- [ ] JSON-LD validates in Rich Results Test
- [ ] No duplicate definition strings outside entity file
