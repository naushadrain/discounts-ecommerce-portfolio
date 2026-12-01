import { ContentPage } from "@/components/shared/content-page";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { technologies } from "@/data/technologies";

export const metadata = pageMetadata(routes.technologies);

export default function TechnologiesPage() {
  return <ContentPage path={routes.technologies} entries={technologies} />;
}
