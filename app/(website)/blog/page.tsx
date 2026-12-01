import { ContentPage } from "@/components/shared/content-page";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";

export const metadata = pageMetadata(routes.blog);

export default function BlogPage() {
  return <ContentPage path={routes.blog} />;
}
