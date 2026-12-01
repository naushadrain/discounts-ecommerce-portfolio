import { ContentPage } from "@/components/shared/content-page";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";

export const metadata = pageMetadata(routes.privacy);

export default function PrivacyPage() {
  return <ContentPage path={routes.privacy} />;
}
