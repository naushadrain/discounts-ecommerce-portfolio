import { healthcareSolutions } from "./healthcare-solutions";
import { businessSolutions } from "./business-solutions";
import type { BusinessSlug, CatalogCategory } from "@/types/enterprise";

// Keep published addresses reachable while advertising only the canonical profiles.
export const productAliases: ReadonlyMap<string, BusinessSlug> = new Map([
  ["erp-crm","erp"], ["inventory-billing","inventory-management"],
  ["multi-vendor-marketplace","marketplace"], ["saas-solutions","saas-platform"],
]);

export const products = [...businessSolutions, ...healthcareSolutions];
export type CatalogProduct = typeof products[number];

export function catalogCategory(product: CatalogProduct): CatalogCategory {
  return "interfaces" in product ? "Healthcare Technology" : product.category;
}

export function findProduct(slug: string) {
  return products.find(p => p.slug === (productAliases.get(slug) ?? slug));
}
