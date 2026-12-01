import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { routes } from "@/constants";

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href={routes.home} className={`inline-flex shrink-0 rounded-md ${onDark ? "bg-white" : "dark:bg-white"}`}>
      <Image
        src={site.brand.logoPath}
        alt={site.name}
        width={2172}
        height={724}
        sizes="(min-width: 640px) 168px, 132px"
        className="h-auto w-33 sm:w-42"
      />
    </Link>
  );
}
