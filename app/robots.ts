import type { MetadataRoute } from "next";
import { getSite } from "@/lib/data";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${getSite().url}/sitemap.xml` };
}
