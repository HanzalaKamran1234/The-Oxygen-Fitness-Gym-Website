import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://the-oxygen-fitness-gym-website.vercel.app";
  const routes = [
    "",
    "/about",
    "/classes",
    "/trainers",
    "/facilities",
    "/gallery",
    "/reviews",
    "/membership",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));
}
