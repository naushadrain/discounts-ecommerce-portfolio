import { Container } from "@/components/shared/container";
import { getSocialLinks, SocialLinks } from "@/components/shared/social-links";
import { ContactDetails, getContactDetails } from "@/components/layout/footer-contact";

export function TopBar() {
  const omit = ["github"] as const;
  if (!getContactDetails(true).length && !getSocialLinks(omit).length) return null;

  return (
    <div className="brand-dark hidden bg-(--brand-navy) text-sm text-(--brand-on-dark-muted) md:block">
      <Container wide>
        <div className="flex min-h-10 items-center justify-between gap-4 py-1.5 [&_a[rel]]:size-8">
          <ContactDetails compact />
          <div className="ml-auto"><SocialLinks exclude={omit} /></div>
        </div>
      </Container>
    </div>
  );
}
