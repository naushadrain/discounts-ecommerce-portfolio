import Link from "next/link";
import { contactLink, startProject } from "@/config/navigation";

export function FooterCta() {
  return (
    <section aria-labelledby="footer-project-heading" className="footer-project relative overflow-hidden rounded-2xl border border-white/15 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
      <div className="relative flex flex-wrap items-center justify-between gap-x-8 gap-y-6">
        <div className="max-w-xl">
          <h2 id="footer-project-heading" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Have a Project in Mind?</h2>
          <p className="mt-3 max-w-prose leading-relaxed text-(--brand-on-dark-muted)">Transform your ideas into powerful digital solutions with our technology expertise.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={startProject.href} className="brand-button">{startProject.label}</Link>
          <Link href={contactLink.href} className="inline-flex min-h-11 items-center rounded-lg border border-white/35 px-4 text-sm font-semibold text-white hover:bg-white/10">{contactLink.label}</Link>
        </div>
      </div>
    </section>
  );
}
