# Knowledge Extension Guide

How to add a new concept to the Kribana knowledge system.

## 1. Create the entity file

Add `src/knowledge/entities/my-concept.ts`:

```typescript
import type { ContentNode } from "../types/node";

export const myConcept: ContentNode = {
  id: "my-concept",
  type: "concept",
  slug: "my-concept",
  name: "My Concept",
  canonicalDefinition: "One-sentence canonical definition using the term explicitly.",
  summary: "Two-sentence summary for metadata and cards.",
  facts: [
    {
      id: "fact-my-concept-capability",
      claim: "Kribana supports My Concept by…",
      claimType: "capability",
      confidence: "verified",
      source: "docs/guide/…",
      updatedAt: "2026-07-01",
    },
  ],
  relationships: [{ edgeId: "rel-platform-contains-my-concept" }],
  provenance: {
    author: "Name",
    reviewer: "Engineering",
    updated: "2026-07-01",
    status: "published",
    version: "1.0.0",
  },
  metadata: {
    glossary: true,
    guide: false,
    docsPath: "/docs/guide/…",
  },
};
```

## 2. Add graph edges

In `src/knowledge/relationships/edges.ts`:

```typescript
{
  id: "rel-platform-contains-my-concept",
  type: "contains",
  source: "platform",
  target: "my-concept",
},
```

Reference the edge id in the entity's `relationships` array.

## 3. Register the node

Add to `ALL_NODES` in `src/knowledge/utils/registry.ts`:

```typescript
import { myConcept } from "../entities/my-concept";

const ALL_NODES = […, myConcept];
```

Export from `src/knowledge/entities/index.ts`.

## 4. Choose render surfaces

| Goal | Set in metadata |
|------|-----------------|
| Glossary page | `glossary: true` (default for published concepts) |
| Full guide | `guide: true` + add faq, comparisons, examples |
| Commercial snippet only | Import `renderWebsiteSnippet(node)` in a component |

No page changes needed for glossary — `generateStaticParams` reads from registry.

## 5. Validate

```bash
npm run build
```

In development, graph validation warnings log missing edge references.

## 6. Link from related nodes

Add edges from existing nodes (e.g. `platform` → `contains` → `my-concept`). Related links generate automatically on guide/glossary pages.

## Adding a policy node

Use `type: "policy"`, place under `entities/policies/` when you split the folder, set `claimType: "policy"` on facts. Render to `/legal/…` with a dedicated policy renderer (future).

## Adding evidence

1. Create a benchmark or source object (future `entities/evidence/`)
2. Reference its id in fact `source`
3. Set `confidence: "verified"` or `"measured"`

## Internationalization

Wrap strings in `LocalizedText`:

```typescript
name: { default: "Usage-Based Billing", locales: { de: "Nutzungsbasierte Abrechnung" } }
```

Renderers accept `locale` parameter; pages default to `"en"`.

## Do not

- Duplicate definitions in React components
- Hardcode internal links — use graph-generated `RelatedLink.href`
- Hand-write JSON-LD on new pages
- Add facts without ids
