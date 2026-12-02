import { isServiceActive, serviceDestinations } from "@/data/navigation-destinations";
import { serviceContent } from "@/data/services/content";
import type { ServiceProfile } from "@/types/service";

export { healthcareServices, legacyServices } from "@/data/services/legacy";

export const services: readonly ServiceProfile[] = serviceContent.map((entry, index) => {
  const destination = serviceDestinations.find(([slug]) => slug === entry.slug);
  if (!destination) throw new Error(`Missing service destination for ${entry.slug}`);
  const [slug, title, , iconKey] = destination;
  return {
    ...entry, id: slug, title, shortTitle: title, iconKey, displayOrder: index + 1, isActive: isServiceActive(slug),
    heroImage: `/images/services/${slug}.svg`,
    seoTitle: `${title} Services`, seoDescription: entry.overview,
    seoKeywords: [title, ...entry.solutionTypes],
  };
}).filter(service => service.isActive);

export const serviceAliases: ReadonlyMap<string, string> = new Map([
  ["e-commerce", "ecommerce-development"],
  ["mobile-development", "mobile-app-development"],
  ["custom-software", "custom-software-development"],
]);

export function findService(slug: string) {
  return services.find(service => service.slug === (serviceAliases.get(slug) ?? slug));
}
