import { ContentPage } from "@/components/shared/content-page";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { healthcareServices } from "@/data/services";

export const metadata = pageMetadata(routes.healthcare);

export default function HealthcarePage() {
  return <ContentPage path={routes.healthcare} entries={healthcareServices} detailBase={routes.services} />;
}
