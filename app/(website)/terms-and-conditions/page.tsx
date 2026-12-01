import { ContentPage } from "@/components/shared/content-page";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";

export const metadata = pageMetadata(routes.terms);

export default function TermsPage() {
  return <ContentPage path={routes.terms} />;
}
