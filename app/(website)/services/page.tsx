import { ContentPage } from "@/components/shared/content-page";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { services } from "@/data/services";

export const metadata = pageMetadata(routes.services);

export default function ServicesPage() {
  return <ContentPage path={routes.services} entries={services} detailBase={routes.services} />;
}
