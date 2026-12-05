import type { MetadataRoute } from "next";
import { LIVE_ROUTE_PATHS } from "@/data/liveRoutes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://printsempire.com",
      changeFrequency: "weekly",
      priority: 1,
    },
    ...LIVE_ROUTE_PATHS
      .filter((path) => path !== "/")
      .map((path) => ({
        url: `https://printsempire.com${path}`,
        changeFrequency: "weekly" as const,
        priority: path.startsWith("/apparel") || path.startsWith("/services") ? 0.8 : 0.6,
      })),
  ];
}
