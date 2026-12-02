import type { Product } from "@/types/content";
import { healthcareSolutions } from "@/data/healthcare-solutions";

// Published solution profiles can describe concepts as well as available products.
export const products: readonly Product[] = healthcareSolutions;
