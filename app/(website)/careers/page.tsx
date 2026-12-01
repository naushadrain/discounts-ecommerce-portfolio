import { ContentPage } from "@/components/shared/content-page";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";

export const metadata = pageMetadata(routes.careers);

export default function CareersPage() {
  return <ContentPage path={routes.careers} />;
}
