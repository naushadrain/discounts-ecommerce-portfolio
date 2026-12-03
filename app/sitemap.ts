import type { MetadataRoute } from "next";
import { pageContent } from "@/config/seo";
import { site } from "@/config/site";
import { routes } from "@/constants";
import { industries } from "@/data/industries";
import { technologyCategories } from "@/data/technology-categories";
import { publishedProjects } from "@/data/projects";
import { products } from "@/data/products";
import { legacyServices, services } from "@/data/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = site;
  if (!url) return [];

  const paths = [
    ...Object.values(routes).filter((path) => pageContent[path].published),
    ...[...services, ...legacyServices].map(({ slug }) => `${routes.services}/${slug}`),
    ...industries.map(({ slug }) => `${routes.industries}/${slug}`),
    ...technologyCategories.map(({slug}) => routes.technologies + "/" + slug),
    ...publishedProjects.map(({slug}) => routes.portfolio + "/" + slug),
    ...products.map(({ slug }) => `${routes.products}/${slug}`),
  ];

  return paths.map((path) => ({ url: new URL(path.endsWith("/") ? path : `${path}/`, url).href }));
}
