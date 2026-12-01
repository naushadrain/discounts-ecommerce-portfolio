import Link from "next/link";
import { footerGroups } from "@/config/footer";

export function FooterLinks() {
  return footerGroups.map(({ title, links }) => (
    <nav aria-label={title} key={title}>
      <h2 className="mb-3 text-base font-bold text-white">{title}</h2>
      <ul className="space-y-1">
        {links.map(({ href, label }) => (
          <li key={label}>
            <Link href={href} className="inline-flex min-h-9 items-center text-sm leading-snug text-(--brand-on-dark-muted) hover:text-white hover:underline hover:underline-offset-4 lg:min-h-8">{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  ));
}
