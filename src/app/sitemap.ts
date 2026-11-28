import type { MetadataRoute } from "next";
import { events } from "@/content/events";
import { SITE_URL } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about",
    "/events",
    "/executive-board",
    "/partner",
    "/socials",
    "/study-guides",
  ];

  const staticEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${SITE_URL}${route}`,
  }));

  const eventEntries: MetadataRoute.Sitemap = events.map((event) => ({
    url: `${SITE_URL}/events/${event.slug}`,
  }));

  return [...staticEntries, ...eventEntries];
}
