import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { BackToTop } from "@/components/shared/back-to-top";

export default function WebsiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a id="skip-to-content" href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:rounded-md focus:bg-card focus:p-3">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 scroll-mt-20">{children}</main>
      <Footer />
      <BackToTop />
    </>
  );
}
