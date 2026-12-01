import { notFound } from "next/navigation";

export const metadata = { robots: { index: false, follow: true } };

export default async function CareersDetail({ params }: { params: Promise<{ slug: string }> }) {
  // Resolve the request before returning the fallback for the unpublished catalog.
  await params;
  notFound();
}
