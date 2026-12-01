import { ContentPage } from "@/components/shared/content-page";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { projects } from "@/data/projects";

export const metadata = pageMetadata(routes.portfolio);

export default function PortfolioPage() {
  return <ContentPage path={routes.portfolio} entries={projects} detailBase={routes.portfolio} />;
}
