import type { MetadataRoute } from "next";

const BASE_URL = "https://ninja-phi-brown.vercel.app/";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/tools",
    "/tools/json-formatter",
    "/tools/json-validator",
    "/tools/json-minifier",
    "/tools/json-to-csv",
    "/tools/base64",
    "/tools/url-encoder",
    "/tools/jwt-decoder",
    "/tools/sha256-generator",
    "/tools/regex-tester",
    "/tools/unix-timestamp-converter",
    "/tools/html-entity-converter",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}