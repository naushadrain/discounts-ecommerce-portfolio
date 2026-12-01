"use client";

import { PageBanner } from "@/components/shared/page-banner";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <PageBanner title="Something went wrong" description="The page could not be loaded.">
      <button type="button" onClick={retry} className="mb-4 cursor-pointer rounded-md border px-4 py-2 hover:bg-muted">
        Try again
      </button>
    </PageBanner>
  );
}
