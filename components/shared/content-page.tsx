import Link from "next/link";
import { pageContent } from "@/config/seo";
import type { WebsiteRoute } from "@/constants";
import type { ContentEntry } from "@/types/content";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { Container } from "@/components/shared/container";
import { PageBanner } from "@/components/shared/page-banner";

export function ContentPage({
  path,
  entries = [],
  detailBase,
}: {
  path: WebsiteRoute;
  entries?: readonly ContentEntry[];
  detailBase?: WebsiteRoute;
}) {
  const { title, description } = pageContent[path];

  return (
    <>
      <PageBanner title={title} description={description}>
        <Breadcrumb current={title} />
      </PageBanner>
      {entries.length > 0 && (
        <section aria-label={title} className="py-10">
          <Container>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {entries.map((entry) => (
                <li key={entry.id} className="rounded-xl border bg-card p-5">
                  <h2 className="font-heading text-lg font-semibold">
                    {detailBase ? (
                      <Link className="underline decoration-border underline-offset-4 hover:decoration-primary" href={`${detailBase}/${entry.slug}`}>
                        {entry.title}
                      </Link>
                    ) : entry.title}
                  </h2>
                  <p className="mt-2 text-muted-foreground">{entry.description}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
