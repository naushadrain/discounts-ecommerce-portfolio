import { pageContent } from "@/config/seo";
import type { WebsiteRoute } from "@/constants";
import type { ContentEntry } from "@/types/content";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { PageBanner } from "@/components/shared/page-banner";

export function DetailPage({ entry, parent }: { entry: ContentEntry; parent: WebsiteRoute }) {
  return (
    <PageBanner title={entry.title} description={entry.description}>
      <Breadcrumb current={entry.title} parent={{ label: pageContent[parent].title, href: parent }} />
    </PageBanner>
  );
}
