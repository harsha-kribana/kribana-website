# Kribana Knowledge Architecture

Headless organizational knowledge for the Kribana website. The site is one **renderer**; canonical truth lives in `src/knowledge/`.

## Design principles

1. **Entity-first** — one concept = one file = one `ContentNode`
2. **Graph-first** — relationships are edges in `relationships/edges.ts`, not duplicated strings
3. **Renderer-driven** — pages import renderers; they never embed definitions
4. **Provenance by default** — every node carries author, reviewer, version, status
5. **Presentation never duplicates knowledge** — marketing pages compose snippets

## Folder structure

```
src/knowledge/
├── types/           # ContentNode, Fact, RelationshipEdge, view types
├── entities/        # One ContentNode per entity file
├── relationships/   # Central edge store (sole source of truth for graph)
├── renderers/       # Pure functions: node → view data
├── exporters/       # node registry → JSON, llms.txt, OpenAPI hints
└── utils/           # Registry, graph queries, paths, filters
```

## ContentNode

Each entity exports a single `ContentNode` containing:

- Canonical definition (repeat verbatim across renderers)
- Typed facts with IDs and confidence levels
- Examples, comparisons, FAQ
- References to relationship edges (by id)
- Provenance and optional version history

## Relationship model

Edges are first-class:

```typescript
{ id, type, source, target, metadata? }
```

Nodes declare `{ edgeId }` references. Graph utilities resolve related content for internal linking — **never hardcode `/guides/...` in entity files**; use `knowledgePaths` via renderers.

## Renderers

| Renderer | Output | Used by |
|----------|--------|---------|
| `guide.ts` | `GuideView` | `/guides/[slug]` |
| `glossary.ts` | `GlossaryView` | `/glossary/[slug]` |
| `website.ts` | `WebsiteSnippetView` | Commercial pages |
| `jsonld.ts` | `@graph` | All knowledge pages |
| `faq.ts` | FAQPage schema | Guide pages |
| `markdown.ts` | Markdown export | Future blog/docs sync |
| `schema.ts` | Next.js Metadata | Page `generateMetadata` |

## Exporters

| Route | Exporter |
|-------|----------|
| `/knowledge.json` | All published entities |
| `/entities.json` | Entity ids + relationships |
| `/glossary.json` | Term definitions |
| `/llms.txt` | AI-oriented site map |

## Page types

### Educational (full render)

- `/guides` — deep content from nodes with `metadata.guide: true`
- `/glossary` — definitions from all published glossary nodes

### Commercial (thin composition)

- `/platform` — hero + `PlatformKnowledgeBand` (snippet from `platform` node)

## JSON-LD

Generated from nodes + graph. Never hand-write Organization/Product/FAQ schema on pages.

Supported types: Organization, WebSite, SoftwareApplication, Product, WebPage, Article, FAQPage, BreadcrumbList, DefinedTerm, CollectionPage.

## Maturity levels

| Level | Description |
|-------|-------------|
| L0 | Marketing website |
| L1 | SEO foundation |
| L2 | Structured entity model ← **current** |
| L3 | Canonical knowledge system ← **guides/glossary live** |
| L4 | Evidence-backed graph |
| L5 | Multi-channel publishing |
| L6 | Industry reference source |

## Six-phase roadmap

1. **Technical foundation** — metadata, sitemap, performance
2. **Entity architecture** — nodes, edges, registry
3. **Content architecture** — guides, glossary, thin commercial layers
4. **Knowledge architecture** — benchmarks, provenance sources, policy nodes
5. **Authority architecture** — case studies, research, third-party validation
6. **Distribution architecture** — GitHub, OpenAPI, SDK READMEs from same nodes

## Tradeoffs

| Decision | Why | Cost |
|----------|-----|------|
| TypeScript not CMS | Version control, type safety, no sync drift | Non-marketers edit TS |
| Central edge store | Graph queries, validation | Large graphs need split edge files |
| Static registry | Zero runtime graph cost, tree-shaking | Manual registry list until codegen |
| Renderers return data | RSC-friendly, testable, reusable | Extra layer vs inline JSX |

See also: [Extension Guide](./knowledge-extension-guide.md) · [Best Practices](./knowledge-best-practices.md)
