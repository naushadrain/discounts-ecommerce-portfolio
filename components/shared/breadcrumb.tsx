import Link from "next/link";
import { routes } from "@/constants";

export function Breadcrumb({
  current,
  parent,
}: {
  current: string;
  parent?: { label: string; href: string };
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link className="hover:underline" href={routes.home}>Home</Link></li>
        {parent && (
          <li className="flex gap-2">
            <span aria-hidden="true">/</span>
            <Link className="hover:underline" href={parent.href}>{parent.label}</Link>
          </li>
        )}
        <li className="flex gap-2" aria-current="page">
          <span aria-hidden="true">/</span>
          {current}
        </li>
      </ol>
    </nav>
  );
}
