import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { courses, posts } from "@/lib/data";

async function baseUrl() { const requestHeaders = await headers(); const host = requestHeaders.get("x-forwarded-host") || requestHeaders.get("host") || "localhost:3000"; const protocol = requestHeaders.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https"); return `${protocol}://${host}`; }
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = await baseUrl();
  const staticRoutes = ["", "/courses", "/blog", "/about-us", "/authors", "/contact-us", "/faq", "/application", "/subscription", "/service/ai", "/lingano-business", "/placement-test", "/free-sessions", "/free-conversation-sessions", "/free-ielts-sessions", "/free-business-sessions", "/terms-conditions", "/privacy"];
  return [...staticRoutes.map((route) => ({ url: `${base}${route}`, changeFrequency: route === "" || route === "/blog" ? "daily" as const : "weekly" as const, priority: route === "" ? 1 : .7 })), ...courses.map((course) => ({ url: `${base}/courses/${course.slug}`, changeFrequency: "weekly" as const, priority: .8 })), ...posts.map((post) => ({ url: `${base}/blog/${post.categorySlug}/${post.slug}`, changeFrequency: "monthly" as const, priority: .6 }))];
}
