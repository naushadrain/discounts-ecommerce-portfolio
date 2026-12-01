import { ContentPage } from "@/components/shared/content-page";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";

export const metadata = pageMetadata(routes.quote);

export default function QuotePage() {
  return <ContentPage path={routes.quote} />;
}
