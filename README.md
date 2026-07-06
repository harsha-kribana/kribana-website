# Kribana Website

Marketing site and canonical knowledge layer for [Kribana](https://kribana.com) — the agentic revenue platform for Usage-Based Billing.

Built with **Next.js 16** (App Router), **React 19**, **TypeScript**, and **Tailwind CSS v4**.

---

## Architecture

This is not a conventional marketing site. Content is organized as a **headless knowledge system**:

```
src/knowledge/          ← canonical truth (entities, graph, facts)
        ↓
   renderers / exporters
        ↓
┌───────┼────────┬──────────┐
Website  Guides   Glossary   JSON / llms.txt
```

- **Entities** — one concept per file (`ContentNode`), with definitions, facts, FAQ, and provenance
- **Relationships** — first-class graph edges (`contains`, `integrates_with`, …)
- **Renderers** — pure functions that turn nodes into page views, metadata, and JSON-LD
- **Exporters** — machine-readable outputs for AI and future channels

The website is one **renderer**. Guides and glossary pages render directly from the graph. Commercial pages (e.g. `/platform`) compose thin snippets — they never duplicate definitions inline.

Full design: [`docs/knowledge-architecture.md`](docs/knowledge-architecture.md)

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

| Command | Description |
|---------|-------------|
| `npm run build` | Production build (SSG for guides, glossary, exports) |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run lighthouse` | Run Lighthouse audit script |

---

## Project structure

```
src/
├── app/                 # Next.js routes (pages are views, not sources of truth)
│   ├── guides/          # Educational content from ContentNodes
│   ├── glossary/        # Canonical definitions
│   ├── platform/        # Commercial page + knowledge snippet band
│   └── *.json, llms.txt # Static knowledge exports
├── knowledge/           # Headless knowledge system
│   ├── entities/        # ContentNode definitions (one file per concept)
│   ├── relationships/   # Graph edges
│   ├── renderers/       # guide, glossary, jsonld, website, …
│   ├── exporters/       # knowledge.json, llms.txt, …
│   └── utils/           # Registry, graph queries, paths
├── components/          # UI (marketing + knowledge page shells)
├── data/                # Implementation docs (docs guides)
└── lib/                 # SEO, routes, analytics, forms
docs/
├── knowledge-architecture.md
├── knowledge-extension-guide.md
└── knowledge-best-practices.md
```

---

## Key routes

| Route | Purpose |
|-------|---------|
| `/` | Home |
| `/platform`, `/agent`, `/pricing` | Commercial pages |
| `/guides`, `/guides/[slug]` | In-depth guides (from knowledge graph) |
| `/glossary`, `/glossary/[slug]` | Canonical term definitions |
| `/docs` | API & integration documentation |
| `/knowledge.json` | Published entity export |
| `/entities.json` | Entity graph export |
| `/glossary.json` | Glossary export |
| `/llms.txt` | AI-oriented site map |

---

## Working with knowledge

Add or edit content in `src/knowledge/entities/`, not in page components.

```typescript
import { getNodeById, getKnowledgeGraph, renderGuide } from "@/knowledge";

const node = getNodeById("usage-based-billing");
const view = renderGuide(node!, getKnowledgeGraph());
```

Quick references:

- **Add a concept:** [`docs/knowledge-extension-guide.md`](docs/knowledge-extension-guide.md)
- **Authoring rules:** [`docs/knowledge-best-practices.md`](docs/knowledge-best-practices.md)
- **Module entrypoint:** [`src/knowledge/README.md`](src/knowledge/README.md)

After changing entities or edges, run `npm run build` to regenerate static pages and exports.

---

## Deploy

Deploy like any Next.js app (Vercel, etc.). All guide, glossary, and export routes are statically generated at build time.

See [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying).
