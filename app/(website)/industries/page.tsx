import { IndustryListing } from "@/components/sections/products/catalog-pages";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import "@/styles/services.css";
import "@/styles/enterprise.css";

export const metadata = pageMetadata(routes.industries);

export default function Page() {
  return <IndustryListing/>;
}
