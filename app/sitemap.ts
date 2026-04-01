import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://allystandards.com", lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: "https://allystandards.com/impressum", lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: "https://allystandards.com/datenschutz", lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: "https://allystandards.com/agb", lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: "https://allystandards.com/barrierefreiheit", lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];
}
