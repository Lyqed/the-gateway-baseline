import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    // Let LinkedIn fetch shared pages and their images. Preserve the default
    // crawling policy for other clients.
    rules: [
      { userAgent: "LinkedInBot", allow: "/" },
      { userAgent: "*", disallow: "/" },
    ],
  };
}
