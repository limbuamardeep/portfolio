import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { getWriteups } from "@/lib/writeups";
import { siteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const writeups = await getWriteups();

  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/projects`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...projects
      .filter((project) => project.caseStudy)
      .map((project) => ({
        url: `${siteUrl}/projects/${project.slug}`,
        changeFrequency: "yearly" as const,
        priority: 0.8,
      })),
    {
      url: `${siteUrl}/writeups`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...writeups.map((writeup) => ({
      url: `${siteUrl}/writeups/${writeup.slug}`,
      lastModified: new Date(`${writeup.date}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${siteUrl}/contact`,
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];
}
