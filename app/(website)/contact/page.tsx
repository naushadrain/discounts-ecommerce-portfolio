import { ContentPage } from "@/components/shared/content-page";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";

export const metadata = pageMetadata(routes.contact);

export default function ContactPage() {
  return <ContentPage path={routes.contact} />;
}
