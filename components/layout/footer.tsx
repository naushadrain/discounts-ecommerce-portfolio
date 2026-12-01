import { site } from "@/config/site";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/shared/logo";
import { SocialLinks } from "@/components/shared/social-links";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { FooterBottom } from "@/components/layout/footer-bottom";
import { FooterContact } from "@/components/layout/footer-contact";
import { FooterCta } from "@/components/layout/footer-cta";
import { FooterLinks } from "@/components/layout/footer-links";

export function Footer() {
  return (
    <footer className="brand-dark border-t-2 border-(--brand-orange) bg-(--brand-navy) text-(--brand-on-dark)">
      <Container wide>
        <div className="pt-8 sm:pt-11"><FooterCta /></div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 py-10 md:grid-cols-4 lg:grid-cols-[1.35fr_repeat(4,minmax(0,1fr))] lg:gap-x-8 lg:py-12">
          <div className="col-span-2 space-y-3 md:col-span-4 lg:col-span-1">
            <Logo onDark />
            <p className="text-sm font-bold text-white">{site.name}</p>
            <p className="text-sm font-semibold text-(--brand-highlight)">{site.tagline}</p>
            <p className="max-w-lg text-sm leading-relaxed text-(--brand-on-dark-muted)">
              {site.name} is a technology solutions company focused on healthcare innovation, software development, e-commerce and digital transformation.
            </p>
            <SocialLinks />
          </div>
          <FooterLinks />
        </div>
        <FooterContact />
        {site.newsletterEndpoint && (
          <section aria-labelledby="newsletter-heading" className="flex flex-wrap justify-between gap-6 border-t border-white/12 py-7">
            <div>
              <h2 id="newsletter-heading" className="text-xl font-bold text-white">Stay Connected With Us</h2>
              <p className="mt-2 text-sm text-(--brand-on-dark-muted)">Get technology insights, company updates and digital innovation news.</p>
            </div>
            <NewsletterForm endpoint={site.newsletterEndpoint} />
          </section>
        )}
      </Container>
      <FooterBottom />
    </footer>
  );
}
