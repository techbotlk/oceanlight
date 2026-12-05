import { products, categories } from "@/lib/data";

const LIGHTING_SLUGS = new Set([
  "indoor-lighting", "outdoor-lighting", "commercial-lighting",
  "led-bulbs", "led-tube-lights", "led-ceiling-lights",
  "led-strip-lighting", "led-mirror-lights", "led-step-lights", "electrical-items",
]);

export default function sitemap() {
  const baseUrl = "https://www.oceanlighting.lk";
  const now = new Date();

  const staticPages = [
    { url: baseUrl, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/lighting`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/bathware`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/projects`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/gallery`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const productUrls = products.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: new Date(product.updatedAt || now),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const categoryUrls = categories.map((category) => {
    const base = LIGHTING_SLUGS.has(category.slug) ? "lighting" : "bathware";
    return {
      url: `${baseUrl}/${base}?category=${category.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    };
  });

  return [...staticPages, ...categoryUrls, ...productUrls];
}
