import { ContentPage } from "@/components/shared/content-page";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { industries } from "@/data/industries";

export const metadata = pageMetadata(routes.industries);

export default function IndustriesPage() {
  return <ContentPage path={routes.industries} entries={industries} detailBase={routes.industries} />;
}
