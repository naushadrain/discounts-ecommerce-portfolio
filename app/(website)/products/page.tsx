import { ContentPage } from "@/components/shared/content-page";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { products } from "@/data/products";

export const metadata = pageMetadata(routes.products);

export default function ProductsPage() {
  return <ContentPage path={routes.products} entries={products} detailBase={routes.products} />;
}
