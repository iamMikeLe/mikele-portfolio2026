import type { MetadataRoute } from "next";

const baseUrl = "https://mike-le.info";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/resume", "/hire-me"].map((path) => ({
    url: `${baseUrl}${path}`,
  }));
}
