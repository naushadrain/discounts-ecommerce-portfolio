import Link from "next/link";
import { cacheLife } from "next/cache";
import { legalLinks } from "@/config/navigation";
import { site } from "@/config/site";
import { Container } from "@/components/shared/container";

export async function FooterBottom() {
  "use cache";
  cacheLife("hours");

  return (
    <div className="border-t border-white/12 bg-(--brand-navy-deep) py-4 text-sm text-(--brand-on-dark-muted)">
      <Container wide>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p>© {new Date().getFullYear()} {site.name} All rights reserved.</p>
          <nav aria-label="Legal and sitemap" className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {legalLinks.map(({ href, label }) => <Link key={href} href={href} className="inline-flex min-h-10 items-center hover:text-white hover:underline">{label}</Link>)}
            <a href="/sitemap.xml" className="inline-flex min-h-10 items-center hover:text-white hover:underline">Sitemap</a>
          </nav>
        </div>
      </Container>
    </div>
  );
}
