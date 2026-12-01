import { ContentPage } from "@/components/shared/content-page";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";

export const metadata = pageMetadata(routes.about);

export default function AboutPage() {
  return <ContentPage path={routes.about} />;
}
