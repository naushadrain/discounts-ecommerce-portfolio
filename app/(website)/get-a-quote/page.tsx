import { Suspense } from "react";
import { QuoteContext } from "@/components/sections/products/quote-context";
import { industries } from "@/data/industries";
import { publishedProjects } from "@/data/projects";
import { products } from "@/data/products";
import { ContentPage } from "@/components/shared/content-page";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";

export const metadata = pageMetadata(routes.quote);

export default function QuotePage() {
  return <>
    <ContentPage path={routes.quote} />
    <Suspense fallback={null}>
      <QuoteContext projects={publishedProjects.map(({slug,title}) => ({slug,title}))}
        industries={industries.map(({ slug, title }) => ({ slug, title }))}
        solutions={products.map(({ slug, title }) => ({ slug, title }))}/>
    </Suspense>
  </>;
}
