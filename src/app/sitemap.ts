import type { MetadataRoute } from "next";
import { docsGuide } from "@/data/docsGuide";
import { getGlossarySlugs, getGuideSlugs } from "@/knowledge/utils/registry";
import { knowledgePaths } from "@/knowledge/utils/paths";
import { SITE_URL } from "@/lib/seo";
import { routes } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    routes.home,
    routes.platform,
    routes.agent,
    routes.pricing,
    routes.docs,
    routes.company,
    routes.about,
    routes.demo,
    routes.guides,
    routes.glossary,
  ];

  const now = new Date();

  return [
    ...staticRoutes.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === routes.home ? 1 : 0.8,
    })),
    ...getGuideSlugs().map((slug) => ({
      url: `${SITE_URL}${knowledgePaths.guide(slug)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getGlossarySlugs().map((slug) => ({
      url: `${SITE_URL}${knowledgePaths.glossary(slug)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
    ...docsGuide.map((guide) => ({
      url: `${SITE_URL}/docs/guide/${guide.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
