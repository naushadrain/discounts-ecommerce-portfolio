import { CalendarDays, Cloud, HeartPulse, ShieldCheck, Video } from "lucide-react";
import { Container } from "@/components/shared/container";
import { routes } from "@/constants";
import { HomeLink } from "./home-ui";

export function HeroSection() {
  return (
    <section aria-labelledby="home-title" className="home-hero border-b">
      <Container wide>
        <div className="grid items-center gap-8 py-12 sm:gap-12 sm:py-18 lg:grid-cols-[1.16fr_1fr] lg:gap-8 lg:py-20">
          <div className="home-hero-enter min-w-0">
            <p className="home-eyebrow flex items-center gap-2.5 text-primary"><span className="h-px w-5 bg-current" aria-hidden="true" />Your Digital Transformation Partner</p>
            <h1 id="home-title" className="mt-5 text-[clamp(1.65rem,7vw,3.125rem)] leading-[1.08] font-bold tracking-[-0.05em] lg:text-[clamp(2.2rem,3.45vw,3rem)]">
              <span className="block">Engineering Technology.</span>
              <span className="block text-primary">Transforming Healthcare.</span>
              <span className="block">Empowering Businesses.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              We build innovative digital solutions, from telemedicine and healthcare platforms to enterprise software, mobile applications and e-commerce ecosystems. Our technology expertise helps businesses simplify operations, improve experiences and achieve sustainable digital growth.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <HomeLink href={routes.quote} variant="primary">Start Your Project</HomeLink>
              <HomeLink href={routes.products} variant="outline">Explore Our Solutions</HomeLink>
            </div>
            <ul aria-label="Development capabilities" className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-muted-foreground">
              {([
                [ShieldCheck, "Secure by Design"],
                [Cloud, "Scalable Solutions"],
                [HeartPulse, "Healthcare Focused"],
              ] as const).map(([Icon, label]) => (
                <li key={label} className="flex items-center gap-1.5"><Icon className="text-primary" size={16} aria-hidden="true" />{label}</li>
              ))}
            </ul>
          </div>
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}

function HeroVisual() {
  return (
    <figure className="home-hero-enter relative min-w-0 overflow-hidden rounded-2xl bg-(--brand-navy-deep) p-4 text-white shadow-xl sm:p-7">
      <div className="home-visual-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-30 -right-20 size-80 rounded-full border border-(--brand-orange)/30 ring-20 ring-(--brand-orange)/6" aria-hidden="true" />
      <div className="relative flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-(--brand-on-dark-muted)">
          <HeartPulse size={17} aria-hidden="true" className="text-(--brand-highlight)" /> Connected care
        </div>
      </div>
      <div className="relative mt-5 rounded-xl border border-white/20 bg-(--brand-navy-raised) p-3 shadow-xl sm:p-5">
        <div className="flex items-center gap-2 border-b border-white/15 pb-3">
          <span className="grid size-8 place-items-center rounded-md bg-white/10 text-(--brand-highlight)"><HeartPulse size={17} aria-hidden="true" /></span>
          <p className="text-sm font-semibold">Care coordination</p>
        </div>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-lg border border-white/10 bg-(--brand-navy-deep) p-3">
            <CalendarDays size={17} aria-hidden="true" className="mb-2 text-(--brand-highlight)" />
            <p className="text-xs font-semibold">Appointment booking</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-(--brand-navy-deep) p-3">
            <Video size={17} aria-hidden="true" className="mb-2 text-(--brand-highlight)" />
            <p className="text-xs font-semibold">Video consultations</p>
          </div>
        </div>
        <div className="mt-3 rounded-lg border border-white/10 bg-(--brand-navy-deep) p-3">
          <p className="text-xs font-semibold text-(--brand-on-dark-muted)">Patient activity overview</p>
          <svg viewBox="0 0 320 76" aria-hidden="true" className="mt-1 h-14 w-full overflow-visible sm:h-20" fill="none" preserveAspectRatio="none">
            <path d="M0 20H320M0 44H320M0 68H320" stroke="currentColor" opacity=".17" strokeDasharray="4 5" />
            <path d="M0 63C28 63 40 41 64 43S100 63 124 52S146 27 170 30S199 46 219 31S243 12 264 19S296 20 320 5" stroke="var(--brand-highlight)" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="264" cy="19" r="4" fill="var(--brand-highlight)" />
          </svg>
        </div>
      </div>
      <figcaption className="relative mt-4 text-xs tracking-wide text-(--brand-on-dark-muted)">Illustrative healthcare interface</figcaption>
    </figure>
  );
}
