import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";

export function getContactDetails(compact = false) {
  const email = site.contact.email?.trim();
  const phone = site.contact.phone?.trim();
  const phoneHref = phone?.replace(/[\s().-]/g, "");
  const address = site.contact.address?.trim();
  const hours = site.contact.hours?.trim();
  return [
    { label: "Email", Icon: Mail, value: email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null, href: `mailto:${email}` },
    { label: "Phone", Icon: Phone, value: phoneHref && /^\+?\d{5,15}$/.test(phoneHref) ? phone : null, href: `tel:${phoneHref}` },
    { label: "Office", Icon: MapPin, value: address },
    { label: "Business hours", Icon: Clock, value: compact ? null : hours },
  ].filter(({ value }) => Boolean(value));
}

export function ContactDetails({ compact = false }: { compact?: boolean }) {
  const details = getContactDetails(compact);
  if (!details.length) return null;

  return (
    <address className="not-italic">
      <ul className={compact ? "flex flex-wrap items-center gap-x-5 gap-y-1" : "flex flex-wrap gap-x-7 gap-y-3"}>
        {details.map(({ label, Icon, value, href }) => (
          <li key={label} className="flex min-w-0 items-center gap-2 break-words">
            <Icon aria-hidden="true" className="shrink-0" size={16} />
            <span className="sr-only">{label} </span>
            {href ? <a className="min-w-0 hover:underline" href={href}>{value}</a> : <span className="min-w-0">{value}</span>}
          </li>
        ))}
      </ul>
    </address>
  );
}

export function FooterContact() {
  if (!getContactDetails().length) return null;
  return (
    <section className="border-t border-white/12 py-6 text-sm text-(--brand-on-dark-muted)">
      <h2 className="mb-3 text-base font-semibold text-white">Contact information</h2>
      <ContactDetails />
    </section>
  );
}
