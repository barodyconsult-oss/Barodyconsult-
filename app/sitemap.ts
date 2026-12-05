import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://barody.com.ng";
  const lastModified = new Date("2026-12-04");

  return [
    { url: `${baseUrl}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/digital-marketing-lagos`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/brand-identity-design`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/web-design-lagos`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/ai-automation-consulting`, lastModified, changeFrequency: "monthly", priority: 0.9 },
  ];
}
