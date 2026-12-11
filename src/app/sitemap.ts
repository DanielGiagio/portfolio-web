import type { MetadataRoute } from "next";
import { getCaseStudyProjects, portfolio } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = portfolio.site.url;
  const lastModified = portfolio.site.lastUpdated;

  const projectRoutes: MetadataRoute.Sitemap = getCaseStudyProjects().map(
    (project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
