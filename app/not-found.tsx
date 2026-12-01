import Link from "next/link";
import { PageBanner } from "@/components/shared/page-banner";
import { routes } from "@/constants";

export default function NotFound() {
  return (
    <PageBanner title="Page not found" description="The page you requested is unavailable.">
      <Link href={routes.home} className="mb-4 inline-block text-primary underline underline-offset-4">Return home</Link>
    </PageBanner>
  );
}
