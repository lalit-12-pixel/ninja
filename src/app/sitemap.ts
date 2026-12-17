
import type { MetadataRoute } from "next";

const BASE_URL = "https://ninja-phi-brown.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/tools",
    "/tools/json-formatter",
    "/tools/json-minifier",
    "/tools/json-to-csv",
    "/tools/base64",
    "/tools/url-encoder",
    "/tools/jwt-decoder",
    "/tools/sha256",
    "/tools/regex-tester",
    "/tools/timestamp",
    "/tools/uuid-generator",
    "/tools/html-entities",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
