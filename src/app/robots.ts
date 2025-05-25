import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000"; // Changed to http for local development

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/*", // Block all API routes
          "/auth/*", // Authentication-related paths
          "/user/*", // All user-specific pages
          "/_next/*", // Next.js internal routes
          "/_vercel/*", // Vercel deployment internals
          "/.*/edit", // Edit pages pattern
          "/.*/delete", // Delete actions pattern
          "/.*.json", // JSON endpoints
          "/.*.xml", // XML feeds
        ],
      },
      {
        userAgent: "Googlebot-Image",
        disallow: ["/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
