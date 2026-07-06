# Kribana Knowledge System

Canonical organizational knowledge for the Kribana website.

- **Architecture:** [`docs/knowledge-architecture.md`](../../docs/knowledge-architecture.md)
- **Extend:** [`docs/knowledge-extension-guide.md`](../../docs/knowledge-extension-guide.md)
- **Authoring:** [`docs/knowledge-best-practices.md`](../../docs/knowledge-best-practices.md)

```typescript
import { getNodeById, renderGuide, getKnowledgeGraph } from "@/knowledge";

const node = getNodeById("usage-based-billing");
const view = renderGuide(node!, getKnowledgeGraph());
```

Public routes: `/guides`, `/glossary`, `/knowledge.json`, `/entities.json`, `/glossary.json`, `/llms.txt`
